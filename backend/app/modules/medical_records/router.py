from typing import List

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.db.database import get_db
from app.modules.medical_records.schema import (
    MedicalRecordCreate,
    MedicalRecordResponse,
    MedicalRecordUpdate,
)
from app.modules.medical_records.service import (
    medical_record_service,
)

router = APIRouter(
    prefix="/medical-records",
    tags=["Medical Records"],
)


@router.post(
    "",
    response_model=MedicalRecordResponse,
    status_code=status.HTTP_201_CREATED,
)
def create_medical_record(
    record: MedicalRecordCreate,
    db: Session = Depends(get_db),
):
    try:
        return medical_record_service.create_record(
            db,
            record,
        )
    except ValueError as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(e),
        )


@router.get(
    "",
    response_model=List[MedicalRecordResponse],
)
def get_all_medical_records(
    db: Session = Depends(get_db),
):
    return medical_record_service.get_all_records(db)


@router.get(
    "/{record_id}",
    response_model=MedicalRecordResponse,
)
def get_medical_record(
    record_id: int,
    db: Session = Depends(get_db),
):
    try:
        return medical_record_service.get_record(
            db,
            record_id,
        )
    except ValueError as e:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=str(e),
        )


@router.get(
    "/patient/{patient_id}",
    response_model=List[MedicalRecordResponse],
)
def get_patient_medical_records(
    patient_id: int,
    db: Session = Depends(get_db),
):
    return medical_record_service.get_patient_records(
        db,
        patient_id,
    )


@router.get(
    "/doctor/{doctor_id}",
    response_model=List[MedicalRecordResponse],
)
def get_doctor_medical_records(
    doctor_id: int,
    db: Session = Depends(get_db),
):
    return medical_record_service.get_doctor_records(
        db,
        doctor_id,
    )


@router.put(
    "/{record_id}",
    response_model=MedicalRecordResponse,
)
def update_medical_record(
    record_id: int,
    record: MedicalRecordUpdate,
    db: Session = Depends(get_db),
):
    try:
        return medical_record_service.update_record(
            db,
            record_id,
            record,
        )
    except ValueError as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(e),
        )


@router.delete(
    "/{record_id}",
)
def delete_medical_record(
    record_id: int,
    db: Session = Depends(get_db),
):
    try:
        return medical_record_service.delete_record(
            db,
            record_id,
        )
    except ValueError as e:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=str(e),
        )