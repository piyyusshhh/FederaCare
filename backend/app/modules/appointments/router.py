from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.core.rbac import get_current_user
from app.core.response import success_response
from app.db.database import get_db
from app.modules.appointments.schema import (
    AppointmentCreate,
    AppointmentStatusUpdate,
)
from app.modules.appointments.service import appointment_service

router = APIRouter(
    prefix="/appointments",
    tags=["Appointments"],
)


@router.post("/")
def create_appointment(
    appointment: AppointmentCreate,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user),
):
    try:
        created_appointment = appointment_service.create_appointment(
            db=db,
            user_id=current_user["id"],
            appointment_data=appointment,
        )

        return success_response(
            message="Appointment created successfully.",
            data=created_appointment,
        )

    except ValueError as e:
        raise HTTPException(
            status_code=400,
            detail=str(e),
        )


@router.get("/")
def get_all_appointments(
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user),
):
    appointments = appointment_service.get_all_appointments(db)

    return success_response(
        message="Appointments fetched successfully.",
        data=appointments,
    )


@router.get("/{appointment_id}")
def get_appointment(
    appointment_id: int,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user),
):
    try:
        appointment = appointment_service.get_appointment(
            db,
            appointment_id,
        )

        return success_response(
            message="Appointment fetched successfully.",
            data=appointment,
        )

    except ValueError as e:
        raise HTTPException(
            status_code=404,
            detail=str(e),
        )


@router.patch("/{appointment_id}/status")
def update_appointment_status(
    appointment_id: int,
    status_data: AppointmentStatusUpdate,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user),
):
    try:
        appointment = appointment_service.update_status(
            db=db,
            appointment_id=appointment_id,
            status_data=status_data,
        )

        return success_response(
            message="Appointment status updated successfully.",
            data=appointment,
        )

    except ValueError as e:
        raise HTTPException(
            status_code=400,
            detail=str(e),
        )


@router.delete("/{appointment_id}")
def delete_appointment(
    appointment_id: int,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user),
):
    try:
        appointment_service.delete_appointment(
            db=db,
            appointment_id=appointment_id,
        )

        return success_response(
            message="Appointment deleted successfully.",
        )

    except ValueError as e:
        raise HTTPException(
            status_code=404,
            detail=str(e),
        )