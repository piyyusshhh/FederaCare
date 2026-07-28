from typing import Optional

from pydantic import BaseModel


class HospitalCreate(BaseModel):
    name: str
    hospital_type: str
    address: str
    city: str
    state: str
    phone: str
    email: str
    total_beds: Optional[int] = None
    emergency_available: bool = False


class HospitalUpdate(BaseModel):
    name: Optional[str] = None
    hospital_type: Optional[str] = None
    address: Optional[str] = None
    city: Optional[str] = None
    state: Optional[str] = None
    phone: Optional[str] = None
    email: Optional[str] = None
    total_beds: Optional[int] = None
    emergency_available: Optional[bool] = None
    is_verified: Optional[bool] = None


class HospitalResponse(BaseModel):
    id: int
    name: str
    hospital_type: str
    address: str
    city: str
    state: str
    phone: str
    email: str
    total_beds: Optional[int]
    emergency_available: bool
    is_verified: bool

    class Config:
        from_attributes = True
