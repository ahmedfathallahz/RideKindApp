import uuid
from datetime import datetime, timezone

from sqlalchemy import DateTime, ForeignKey, Integer, Numeric, String, Text
from sqlalchemy.orm import Mapped, mapped_column, relationship

from .db import Base


class User(Base):
    __tablename__ = "users"

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    full_name: Mapped[str] = mapped_column(String(120), nullable=False)
    email: Mapped[str] = mapped_column(String(254), unique=True, index=True, nullable=False)
    phone: Mapped[str] = mapped_column(String(32), nullable=False)
    password_hash: Mapped[str] = mapped_column(String(255), nullable=False)
    role: Mapped[str] = mapped_column(String(16), nullable=False)  # rider or driver
    preferred_language: Mapped[str] = mapped_column(String(2), default="ar", nullable=False)
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), default=lambda: datetime.now(timezone.utc), nullable=False
    )

    rider_bookings: Mapped[list["RideBooking"]] = relationship(
        back_populates="rider", foreign_keys="RideBooking.rider_id"
    )


class RideBooking(Base):
    __tablename__ = "ride_bookings"

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    rider_id: Mapped[str] = mapped_column(ForeignKey("users.id"), index=True, nullable=False)
    driver_id: Mapped[str | None] = mapped_column(ForeignKey("users.id"), index=True)
    pickup_zone_id: Mapped[int] = mapped_column(Integer, nullable=False)
    pickup_zone_name: Mapped[str] = mapped_column(String(120), nullable=False)
    dropoff_zone_id: Mapped[int] = mapped_column(Integer, nullable=False)
    dropoff_zone_name: Mapped[str] = mapped_column(String(120), nullable=False)
    passenger_count: Mapped[int] = mapped_column(Integer, nullable=False)
    pickup_at: Mapped[datetime] = mapped_column(DateTime(timezone=False), nullable=False)
    estimated_fare: Mapped[float] = mapped_column(Numeric(10, 2), nullable=False)
    estimate_source: Mapped[str] = mapped_column(String(32), nullable=False)
    status: Mapped[str] = mapped_column(String(20), default="pending", index=True, nullable=False)
    driver_note: Mapped[str | None] = mapped_column(Text)
    actual_base_fare: Mapped[float | None] = mapped_column(Numeric(10, 2))
    actual_extra: Mapped[float | None] = mapped_column(Numeric(10, 2))
    actual_mta_tax: Mapped[float | None] = mapped_column(Numeric(10, 2))
    actual_tip: Mapped[float | None] = mapped_column(Numeric(10, 2))
    actual_tolls: Mapped[float | None] = mapped_column(Numeric(10, 2))
    actual_improvement_surcharge: Mapped[float | None] = mapped_column(Numeric(10, 2))
    actual_congestion_surcharge: Mapped[float | None] = mapped_column(Numeric(10, 2))
    actual_airport_fee: Mapped[float | None] = mapped_column(Numeric(10, 2))
    actual_cbd_congestion_fee: Mapped[float | None] = mapped_column(Numeric(10, 2))
    actual_total: Mapped[float | None] = mapped_column(Numeric(10, 2))
    rider_paid_total: Mapped[float | None] = mapped_column(Numeric(10, 2))
    driver_earnings: Mapped[float | None] = mapped_column(Numeric(10, 2))
    payment_type: Mapped[int | None] = mapped_column(Integer)
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), default=lambda: datetime.now(timezone.utc), nullable=False
    )

    rider: Mapped[User] = relationship(foreign_keys=[rider_id], back_populates="rider_bookings")
    driver: Mapped[User | None] = relationship(foreign_keys=[driver_id])
