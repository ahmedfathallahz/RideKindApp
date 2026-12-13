import json
import math
import os
from datetime import datetime, timedelta, timezone
from decimal import Decimal, ROUND_HALF_UP
from pathlib import Path
from zoneinfo import ZoneInfo

from fastapi import Depends, FastAPI, HTTPException, status
from fastapi.responses import FileResponse
from fastapi.security import OAuth2PasswordBearer
from jose import JWTError, jwt
from pwdlib import PasswordHash
from sqlalchemy import inspect, select, text
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session
from fastapi.staticfiles import StaticFiles

from .db import Base, engine, get_db
from .models import RideBooking, User
from .predictor import fare_predictor
from .schemas import (
    AuthResponse,
    ChatRequest,
    ChatResponse,
    DriverDecision,
    DriverStatusUpdate,
    EstimateRequest,
    LoginRequest,
    LanguageRequest,
    RegisterRequest,
    TripSettlement,
    UserView,
)


ROOT = Path(__file__).resolve().parent.parent
ZONES = json.loads((ROOT / "app" / "data" / "zones.json").read_text(encoding="utf-8"))
ZONE_BY_ID = {zone["id"]: zone for zone in ZONES}
NYC_TZ = ZoneInfo("America/New_York")
JWT_SECRET = os.getenv("JWT_SECRET", "local-demo-only-change-me")
JWT_ALGORITHM = "HS256"
JWT_EXPIRE_MINUTES = int(os.getenv("JWT_EXPIRE_MINUTES", "720"))
password_hash = PasswordHash.recommended()
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/api/auth/login")

app = FastAPI(title="RideKind", version="0.1.0")
app.mount("/static", StaticFiles(directory=ROOT / "static"), name="static")


@app.on_event("startup")
def startup():
    Base.metadata.create_all(bind=engine)
    # Add settlement fields to existing SQLite/PostgreSQL project databases safely.
    new_columns = {
        "actual_base_fare": "NUMERIC(10, 2)",
        "actual_extra": "NUMERIC(10, 2)",
        "actual_mta_tax": "NUMERIC(10, 2)",
        "actual_tip": "NUMERIC(10, 2)",
        "actual_tolls": "NUMERIC(10, 2)",
        "actual_improvement_surcharge": "NUMERIC(10, 2)",
        "actual_congestion_surcharge": "NUMERIC(10, 2)",
        "actual_airport_fee": "NUMERIC(10, 2)",
        "actual_cbd_congestion_fee": "NUMERIC(10, 2)",
        "actual_total": "NUMERIC(10, 2)",
        "rider_paid_total": "NUMERIC(10, 2)",
        "driver_earnings": "NUMERIC(10, 2)",
        "payment_type": "INTEGER",
    }
    existing = {column["name"] for column in inspect(engine).get_columns("ride_bookings")}
    with engine.begin() as connection:
        for name, sql_type in new_columns.items():
            if name not in existing:
                connection.execute(text(f"ALTER TABLE ride_bookings ADD COLUMN {name} {sql_type}"))
                existing.add(name)
        # Bring completed records forward from the earlier commission prototype without deleting history.
        connection.execute(text("""
            UPDATE ride_bookings
            SET rider_paid_total = CASE
                WHEN payment_type IN (0, 1) THEN actual_total
                WHEN payment_type = 2 THEN COALESCE(actual_total, 0) + COALESCE(actual_tip, 0)
                WHEN payment_type IN (3, 6) THEN 0
                ELSE NULL
            END
            WHERE status = 'completed' AND rider_paid_total IS NULL
        """))
        connection.execute(text("""
            UPDATE ride_bookings
            SET driver_earnings = rider_paid_total
            WHERE status = 'completed' AND rider_paid_total IS NOT NULL
              AND (driver_earnings IS NULL OR driver_earnings <> rider_paid_total)
        """))
        if "platform_commission" in existing:
            connection.execute(text("UPDATE ride_bookings SET platform_commission = NULL WHERE platform_commission IS NOT NULL"))
        if "commission_rate" in existing:
            connection.execute(text("UPDATE ride_bookings SET commission_rate = NULL WHERE commission_rate IS NOT NULL"))


@app.get("/")
def home():
    return FileResponse(ROOT / "static" / "index.html")


def issue_token(user: User) -> str:
    expires = datetime.now(timezone.utc) + timedelta(minutes=JWT_EXPIRE_MINUTES)
    payload = {"sub": user.id, "role": user.role, "exp": expires}
    return jwt.encode(payload, JWT_SECRET, algorithm=JWT_ALGORITHM)


def current_user(token: str = Depends(oauth2_scheme), db: Session = Depends(get_db)) -> User:
    unauthorized = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Authentication required",
        headers={"WWW-Authenticate": "Bearer"},
    )
    try:
        payload = jwt.decode(token, JWT_SECRET, algorithms=[JWT_ALGORITHM])
        user_id = payload.get("sub")
        if not user_id:
            raise unauthorized
    except JWTError:
        raise unauthorized
    user = db.get(User, user_id)
    if user is None:
        raise unauthorized
    return user


def require_role(user: User, role: str):
    if user.role != role:
        raise HTTPException(status_code=403, detail=f"This action requires the {role} role")


def quote_for(payload: EstimateRequest):
    if payload.pickup_at.tzinfo is not None:
        pickup_at = payload.pickup_at.astimezone(NYC_TZ).replace(tzinfo=None)
    else:
        pickup_at = payload.pickup_at
    pickup = ZONE_BY_ID.get(payload.pickup_zone_id)
    dropoff = ZONE_BY_ID.get(payload.dropoff_zone_id)
    if not pickup or not dropoff:
        raise HTTPException(status_code=422, detail="Unknown taxi zone")
    prediction = fare_predictor.predict(
        payload.pickup_zone_id,
        payload.dropoff_zone_id,
        payload.passenger_count,
        pickup_at,
        (pickup["lat"], pickup["lon"]),
        (dropoff["lat"], dropoff["lon"]),
    )
    lat1, lon1 = pickup["lat"], pickup["lon"]
    lat2, lon2 = dropoff["lat"], dropoff["lon"]
    phi1, phi2 = math.radians(lat1), math.radians(lat2)
    dphi, dlambda = math.radians(lat2 - lat1), math.radians(lon2 - lon1)
    h = math.sin(dphi / 2) ** 2 + math.cos(phi1) * math.cos(phi2) * math.sin(dlambda / 2) ** 2
    distance_km = 6371.0 * 2 * math.atan2(math.sqrt(h), math.sqrt(1 - h)) * 1.3
    return {
        **prediction,
        "distance_km": round(distance_km, 1),
        "duration_min": int(round(max(4.0, distance_km / 24.0 * 60.0 + 4.0))),
        "currency": "USD",
        "pickup_zone": pickup,
        "dropoff_zone": dropoff,
        "note": "Preview only; final fare may differ." if prediction["is_demo"] else None,
    }


@app.get("/api/health")
def health(db: Session = Depends(get_db)):
    try:
        db.execute(text("SELECT 1"))
        database_status = "connected"
    except Exception:
        database_status = "unavailable"
    return {
        "status": "ok" if database_status == "connected" else "degraded",
        "database": database_status,
        "model": "ready" if fare_predictor.ready else "demo_preview",
    }


@app.get("/api/zones")
def zones():
    return ZONES


@app.post("/api/auth/register", response_model=AuthResponse)
def register(payload: RegisterRequest, db: Session = Depends(get_db)):
    user = User(
        full_name=payload.full_name.strip(),
        email=str(payload.email).lower(),
        phone=payload.phone.strip(),
        password_hash=password_hash.hash(payload.password),
        role=payload.role,
        preferred_language=payload.preferred_language,
    )
    db.add(user)
    try:
        db.commit()
    except IntegrityError:
        db.rollback()
        raise HTTPException(status_code=409, detail="An account with this email already exists")
    db.refresh(user)
    return {"access_token": issue_token(user), "user": user}


@app.post("/api/auth/login", response_model=AuthResponse)
def login(payload: LoginRequest, db: Session = Depends(get_db)):
    user = db.scalar(select(User).where(User.email == str(payload.email).lower()))
    if user is None or not password_hash.verify(payload.password, user.password_hash):
        raise HTTPException(status_code=401, detail="Incorrect email or password")
    return {"access_token": issue_token(user), "user": user}


@app.get("/api/auth/me", response_model=UserView)
def me(user: User = Depends(current_user)):
    return user


@app.post("/api/auth/language", response_model=UserView)
def update_language(payload: LanguageRequest, user: User = Depends(current_user), db: Session = Depends(get_db)):
    user.preferred_language = payload.preferred_language
    db.commit()
    db.refresh(user)
    return user


@app.post("/api/estimate")
def estimate(payload: EstimateRequest):
    pickup_at = payload.pickup_at.astimezone(NYC_TZ).replace(tzinfo=None) if payload.pickup_at.tzinfo else payload.pickup_at
    if pickup_at < datetime.now(NYC_TZ).replace(tzinfo=None):
        raise HTTPException(status_code=422, detail="Pickup time must be in the future")
    return quote_for(payload)


def booking_view(booking: RideBooking):
    return {
        "id": booking.id,
        "rider_name": booking.rider.full_name,
        "driver_name": booking.driver.full_name if booking.driver else None,
        "pickup_zone_id": booking.pickup_zone_id,
        "pickup_zone_name": booking.pickup_zone_name,
        "dropoff_zone_id": booking.dropoff_zone_id,
        "dropoff_zone_name": booking.dropoff_zone_name,
        "passenger_count": booking.passenger_count,
        "pickup_at": booking.pickup_at.isoformat(),
        "estimated_fare": float(booking.estimated_fare),
        "estimate_source": booking.estimate_source,
        "status": booking.status,
        "driver_note": booking.driver_note,
        "actual_base_fare": float(booking.actual_base_fare) if booking.actual_base_fare is not None else None,
        "actual_extra": float(booking.actual_extra) if booking.actual_extra is not None else None,
        "actual_mta_tax": float(booking.actual_mta_tax) if booking.actual_mta_tax is not None else None,
        "actual_tip": float(booking.actual_tip) if booking.actual_tip is not None else None,
        "actual_tolls": float(booking.actual_tolls) if booking.actual_tolls is not None else None,
        "actual_improvement_surcharge": float(booking.actual_improvement_surcharge) if booking.actual_improvement_surcharge is not None else None,
        "actual_congestion_surcharge": float(booking.actual_congestion_surcharge) if booking.actual_congestion_surcharge is not None else None,
        "actual_airport_fee": float(booking.actual_airport_fee) if booking.actual_airport_fee is not None else None,
        "actual_cbd_congestion_fee": float(booking.actual_cbd_congestion_fee) if booking.actual_cbd_congestion_fee is not None else None,
        "actual_total": float(booking.actual_total) if booking.actual_total is not None else None,
        "rider_paid_total": float(booking.rider_paid_total) if booking.rider_paid_total is not None else None,
        "driver_earnings": float(booking.driver_earnings) if booking.driver_earnings is not None else None,
        "payment_type": booking.payment_type,
        "created_at": booking.created_at.isoformat(),
    }


@app.post("/api/bookings")
def create_booking(payload: EstimateRequest, user: User = Depends(current_user), db: Session = Depends(get_db)):
    require_role(user, "rider")
    pickup_at = payload.pickup_at.astimezone(NYC_TZ).replace(tzinfo=None) if payload.pickup_at.tzinfo else payload.pickup_at
    if pickup_at < datetime.now(NYC_TZ).replace(tzinfo=None):
        raise HTTPException(status_code=422, detail="Pickup time must be in the future")
    quote = quote_for(payload)
    booking = RideBooking(
        rider_id=user.id,
        pickup_zone_id=payload.pickup_zone_id,
        pickup_zone_name=quote["pickup_zone"]["name_en"],
        dropoff_zone_id=payload.dropoff_zone_id,
        dropoff_zone_name=quote["dropoff_zone"]["name_en"],
        passenger_count=payload.passenger_count,
        pickup_at=pickup_at,
        estimated_fare=quote["amount"],
        estimate_source=quote["source"],
        payment_type=payload.payment_type,
        status="pending",
    )
    db.add(booking)
    db.commit()
    db.refresh(booking)
    return booking_view(booking)


@app.get("/api/bookings/mine")
def my_bookings(user: User = Depends(current_user), db: Session = Depends(get_db)):
    if user.role == "driver":
        rows = db.scalars(
            select(RideBooking).where(RideBooking.driver_id == user.id).order_by(RideBooking.created_at.desc())
        ).all()
    else:
        rows = db.scalars(
            select(RideBooking).where(RideBooking.rider_id == user.id).order_by(RideBooking.created_at.desc())
        ).all()
    return [booking_view(row) for row in rows]


@app.get("/api/driver/bookings")
def available_bookings(user: User = Depends(current_user), db: Session = Depends(get_db)):
    require_role(user, "driver")
    rows = db.scalars(
        select(RideBooking).where(RideBooking.status == "pending").order_by(RideBooking.created_at.asc())
    ).all()
    return [booking_view(row) for row in rows]


@app.post("/api/driver/bookings/{booking_id}/decision")
def decide_booking(
    booking_id: str,
    payload: DriverDecision,
    user: User = Depends(current_user),
    db: Session = Depends(get_db),
):
    require_role(user, "driver")
    booking = db.get(RideBooking, booking_id)
    if booking is None:
        raise HTTPException(status_code=404, detail="Booking not found")
    if booking.status != "pending":
        raise HTTPException(status_code=409, detail="This request is no longer available")
    booking.status = "accepted" if payload.accepted else "rejected"
    booking.driver_id = user.id
    booking.driver_note = payload.note
    db.commit()
    db.refresh(booking)
    return booking_view(booking)


@app.post("/api/driver/bookings/{booking_id}/status")
def update_trip_status(
    booking_id: str,
    payload: DriverStatusUpdate,
    user: User = Depends(current_user),
    db: Session = Depends(get_db),
):
    require_role(user, "driver")
    booking = db.get(RideBooking, booking_id)
    if booking is None or booking.driver_id != user.id:
        raise HTTPException(status_code=404, detail="Assigned booking not found")
    allowed = {"accepted": "en_route", "en_route": "in_progress"}
    if allowed.get(booking.status) != payload.status:
        raise HTTPException(status_code=409, detail="This trip cannot move to that status")
    booking.status = payload.status
    db.commit()
    db.refresh(booking)
    return booking_view(booking)


@app.post("/api/driver/bookings/{booking_id}/complete")
def complete_trip(
    booking_id: str,
    payload: TripSettlement,
    user: User = Depends(current_user),
    db: Session = Depends(get_db),
):
    require_role(user, "driver")
    booking = db.get(RideBooking, booking_id)
    if booking is None or booking.driver_id != user.id:
        raise HTTPException(status_code=404, detail="Assigned booking not found")
    if booking.status != "in_progress":
        raise HTTPException(status_code=409, detail="Start the trip before completing it")

    values = {
        "actual_base_fare": payload.base_fare,
        "actual_extra": payload.extra,
        "actual_mta_tax": payload.mta_tax,
        "actual_tip": payload.tip,
        "actual_tolls": payload.tolls,
        "actual_improvement_surcharge": payload.improvement_surcharge,
        "actual_congestion_surcharge": payload.congestion_surcharge,
        "actual_airport_fee": payload.airport_fee,
        "actual_cbd_congestion_fee": payload.cbd_congestion_fee,
    }
    cents = Decimal("0.01")
    amounts = {name: Decimal(str(value)).quantize(cents, rounding=ROUND_HALF_UP) for name, value in values.items()}
    component_total = sum(amounts.values(), Decimal("0.00")).quantize(cents, rounding=ROUND_HALF_UP)
    payment_type = payload.payment_type
    # TLC total_amount omits cash tips; the rider's cash total includes the separately recorded tip.
    payable_types = {0, 1, 2}
    no_charge_types = {3, 6}
    tlc_total = Decimal("0.00") if payment_type in no_charge_types else (component_total - amounts["actual_tip"] if payment_type == 2 else component_total)
    rider_paid_total = (tlc_total + amounts["actual_tip"] if payment_type == 2 else tlc_total) if payment_type in payable_types else Decimal("0.00") if payment_type in no_charge_types else None
    if payment_type in payable_types:
        driver_earnings = rider_paid_total
    elif payment_type in no_charge_types:
        driver_earnings = Decimal("0.00")
    else:
        driver_earnings = None

    for name, value in amounts.items():
        setattr(booking, name, value)
    booking.actual_total = tlc_total
    booking.rider_paid_total = rider_paid_total
    booking.driver_earnings = driver_earnings
    booking.payment_type = payment_type
    booking.status = "completed"
    db.commit()
    db.refresh(booking)
    return booking_view(booking)


@app.post("/api/bookings/{booking_id}/cancel")
def cancel_booking(booking_id: str, user: User = Depends(current_user), db: Session = Depends(get_db)):
    require_role(user, "rider")
    booking = db.get(RideBooking, booking_id)
    if booking is None or booking.rider_id != user.id:
        raise HTTPException(status_code=404, detail="Booking not found")
    if booking.status != "pending":
        raise HTTPException(status_code=409, detail="Only pending bookings can be cancelled")
    booking.status = "cancelled"
    db.commit()
    return booking_view(booking)


@app.post("/api/chat", response_model=ChatResponse)
def chat(payload: ChatRequest):
    message = payload.message.casefold()
    if payload.language == "ar":
        if any(word in message for word in ["سعر", "أجرة", "تقدير", "التكلفة"]):
            reply = "اختار منطقة الانطلاق والوجهة والموعد، وبعدها اضغط «احسب التقدير». لو النموذج التدريبي مش متصل، هتظهر لك بوضوح إنها معاينة تجريبية."
        elif any(word in message for word in ["حالة", "فين السائق", "في الطريق", "اكتملت"]):
            reply = "تقدر تتابع حالة الرحلة من «رحلاتي». بعد قبول الطلب هتشوف تحديث السائق: في الطريق، بدأت الرحلة، وبعدها مكتملة. تفاصيل الأجرة المسجلة بتظهر بعد إنهاء الرحلة."
        elif any(word in message for word in ["سائق", "قبول", "وافق", "الحجز"]):
            reply = "بعد إرسال الطلب هتكون حالته «بانتظار سائق». السائق يقدر يقبل الطلب أو يعتذر عنه، ثم يحدّث الحالة من لوحة السائق حتى اكتمال الرحلة."
        elif any(word in message for word in ["إلغاء", "الغاء", "ألغي"]):
            reply = "تقدر تلغي الطلب ما دام بانتظار السائق، من قائمة «رحلاتي». بعد قبول السائق تواصل مع الدعم في النسخة الكاملة."
        elif any(word in message for word in ["موقع", "الخريطة", "لوكيشن"]):
            reply = "اسمح للموقع الجغرافي في المتصفح عشان نوسّط الخريطة عندك. اختار منطقة TLC من القائمتين لأنها المدخل الجغرافي الذي يستخدمه نموذج الأجرة."
        else:
            reply = "أقدر أساعدك في التقدير، الحجز، قبول السائق، أو الموقع. إيه اللي تحب تعرفه؟"
    else:
        if any(word in message for word in ["price", "fare", "estimate", "cost"]):
            reply = "Choose pickup and drop-off zones and a pickup time, then select “Estimate fare”. The app clearly labels preview pricing when the trained model bundle is not installed."
        elif any(word in message for word in ["status", "where is driver", "on the way", "completed"]):
            reply = "Follow the request in My trips. After acceptance, the status moves through driver en route, trip in progress, and completed. The recorded fare breakdown appears when the driver completes the trip."
        elif any(word in message for word in ["driver", "accept", "booking", "request"]):
            reply = "After submission, your trip is marked “Waiting for a driver”. A registered driver can accept or decline it, then update its status from the driver dashboard through completion."
        elif any(word in message for word in ["cancel", "cancellation"]):
            reply = "You can cancel a request while it is still waiting for a driver from “My trips”."
        elif any(word in message for word in ["location", "map", "gps"]):
            reply = "Allow browser location access to center the map. Choose TLC zones from the selectors because zone IDs are the model’s geographic inputs."
        else:
            reply = "I can help with fare estimates, booking requests, driver acceptance, and location. What would you like to know?"
    return {"reply": reply}
