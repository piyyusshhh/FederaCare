from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.core.response import success_response
from app.db.database import get_db
from app.modules.hospitals.schema import HospitalCreate
from app.modules.hospitals.service import hospital_service

router = APIRouter(
    prefix="/hospitals",
    tags=["Hospitals"],
)


@router.post("/")
def create_hospital(
    hospital: HospitalCreate,
    db: Session = Depends(get_db),
):
    try:
        created_hospital = hospital_service.create_hospital(
            db=db,
            hospital_data=hospital,
        )

        return success_response(
            message="Hospital created successfully.",
            data=created_hospital,
        )

    except ValueError as e:
        raise HTTPException(
            status_code=400,
            detail=str(e),
        )