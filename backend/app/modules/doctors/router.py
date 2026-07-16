from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.core.rbac import get_current_user
from app.core.response import success_response
from app.db.database import get_db
from app.modules.doctors.schema import DoctorCreate
from app.modules.doctors.service import doctor_service

router = APIRouter(
    prefix="/doctors",
    tags=["Doctors"],
)


@router.post("/")
def create_doctor(
    doctor: DoctorCreate,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user),
):
    try:
        created_doctor = doctor_service.create_doctor(
            db=db,
            user_id=current_user["id"],
            doctor_data=doctor,
        )

        return success_response(
            message="Doctor profile created successfully.",
            data=created_doctor,
        )

    except ValueError as e:
        raise HTTPException(
            status_code=400,
            detail=str(e),
        )