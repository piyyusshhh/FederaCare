from typing import Optional

from pydantic import BaseModel


class PatientCreate(BaseModel):
    date_of_birth: str
    gender: str
    blood_group: str
    height: str
    weight: str
    emergency_contact: str
    allergies: Optional[str] = None


class PatientUpdate(BaseModel):
    date_of_birth: Optional[str] = None
    gender: Optional[str] = None
    blood_group: Optional[str] = None
    height: Optional[str] = None
    weight: Optional[str] = None
    emergency_contact: Optional[str] = None
    allergies: Optional[str] = None


class PatientResponse(BaseModel):
    id: int
    user_id: int
    date_of_birth: str
    gender: str
    blood_group: str
    height: str
    weight: str
    emergency_contact: str
    allergies: Optional[str]

    class Config:
        from_attributes = True
