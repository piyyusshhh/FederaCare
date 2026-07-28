from datetime import date, datetime
from typing import Optional

from pydantic import BaseModel, ConfigDict, Field


class MedicalRecordCreate(BaseModel):
    patient_id: int = Field(
        ...,
        example=1,
    )

    doctor_id: int = Field(
        ...,
        example=1,
    )

    diagnosis: str = Field(
        ...,
        example="Viral Fever",
    )

    prescription: Optional[str] = Field(
        default=None,
        example="Paracetamol 650mg twice daily",
    )

    notes: Optional[str] = Field(
        default=None,
        example="Patient advised to rest and drink fluids.",
    )

    follow_up_date: Optional[date] = Field(
        default=None,
        example="2026-07-30",
    )


class MedicalRecordUpdate(BaseModel):
    diagnosis: Optional[str] = None
    prescription: Optional[str] = None
    notes: Optional[str] = None
    follow_up_date: Optional[date] = None


class MedicalRecordResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    patient_id: int
    doctor_id: int
    diagnosis: str
    prescription: Optional[str]
    notes: Optional[str]
    follow_up_date: Optional[date]
    created_at: datetime
