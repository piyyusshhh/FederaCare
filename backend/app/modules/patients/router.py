from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.core.rbac import get_current_user
from app.core.response import success_response
from app.db.database import get_db
from app.modules.patients.schema import (
    PatientCreate,
)
from app.modules.patients.service import patient_service

router = APIRouter(
    prefix="/patients",
    tags=["Patients"],
)


@router.post("/")
def create_patient(
    patient: PatientCreate,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user),
):
    try:
        created_patient = patient_service.create_patient(
            db=db,
            user_id=current_user["id"],
            patient_data=patient,
        )

        return success_response(
            message="Patient profile created successfully.",
            data=created_patient,
        )

    except ValueError as e:
        raise HTTPException(
            status_code=400,
            detail=str(e),
        )