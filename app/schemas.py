from datetime import datetime
from typing import Literal

from pydantic import BaseModel, ConfigDict, EmailStr, Field


class RegisterRequest(BaseModel):
    full_name: str = Field(min_length=2, max_length=120)
    email: EmailStr
    phone: str = Field(min_length=5, max_length=32)
    password: str = Field(min_length=8, max_length=128)
    role: Literal["rider", "driver"]
    preferred_language: Literal["ar", "en"] = "ar"


class LoginRequest(BaseModel):
    email: EmailStr
    password: str


class LanguageRequest(BaseModel):
    preferred_language: Literal["ar", "en"]


class UserView(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: str
    full_name: str
    email: EmailStr
    phone: str
    role: str
    preferred_language: str


class AuthResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserView


class EstimateRequest(BaseModel):
    pickup_zone_id: int
    dropoff_zone_id: int
    passenger_count: int = Field(ge=1, le=6)
    pickup_at: datetime
    payment_type: Literal[1, 2] = 1


class BookingRequest(EstimateRequest):
    pass


class DriverDecision(BaseModel):
    accepted: bool
    note: str | None = Field(default=None, max_length=500)


class DriverStatusUpdate(BaseModel):
    status: Literal["en_route", "in_progress"]


class TripSettlement(BaseModel):
    base_fare: float = Field(ge=0, le=100000)
    extra: float = Field(default=0, ge=0, le=100000)
    mta_tax: float = Field(default=0, ge=0, le=100000)
    tip: float = Field(default=0, ge=0, le=100000)
    tolls: float = Field(default=0, ge=0, le=100000)
    improvement_surcharge: float = Field(default=0, ge=0, le=100000)
    congestion_surcharge: float = Field(default=0, ge=0, le=100000)
    airport_fee: float = Field(default=0, ge=0, le=100000)
    cbd_congestion_fee: float = Field(default=0, ge=0, le=100000)
    payment_type: Literal[0, 1, 2, 3, 4, 5, 6] = 1


class ChatRequest(BaseModel):
    message: str = Field(min_length=1, max_length=1000)
    language: Literal["ar", "en"] = "ar"


class ChatResponse(BaseModel):
    reply: str
