from datetime import date, datetime, time
from typing import Optional

from pydantic import BaseModel, ConfigDict, Field

from app.modules.appointments.model import AppointmentStatus


class AppointmentCreate(BaseModel):
    doctor_id: int

    appointment_date: date
    appointment_time: time

    reason: str = Field(
        ...,
        min_length=5,
        max_length=255,
    )

    notes: Optional[str] = Field(
        default=None,
        max_length=500,
    )


class AppointmentStatusUpdate(BaseModel):
    status: AppointmentStatus


class AppointmentResponse(BaseModel):
    id: int

    patient_id: int
    doctor_id: int
    hospital_id: int

    appointment_date: date
    appointment_time: time

    reason: str
    notes: Optional[str]

    status: AppointmentStatus

    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(
        from_attributes=True,
    )