from typing import Optional

from pydantic import BaseModel


class DoctorCreate(BaseModel):
    specialization: str
    experience: int
    qualification: str
    consultation_fee: int
    availability: str


class DoctorUpdate(BaseModel):
    specialization: Optional[str] = None
    experience: Optional[int] = None
    qualification: Optional[str] = None
    consultation_fee: Optional[int] = None
    availability: Optional[str] = None


class DoctorResponse(BaseModel):
    id: int
    user_id: int
    specialization: str
    experience: int
    qualification: str
    consultation_fee: int
    availability: str

    class Config:
        from_attributes = True
