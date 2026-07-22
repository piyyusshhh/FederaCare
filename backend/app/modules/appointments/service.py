from datetime import date, time

from sqlalchemy.orm import Session

from app.core.exceptions import (NotFoundException,ValidationException,)
from app.modules.appointments.model import Appointment
from app.modules.appointments.repository import appointment_repository
from app.modules.appointments.schema import (
    AppointmentCreate,
    AppointmentStatusUpdate,
)
from app.modules.doctors.repository import doctor_repository
from app.modules.patients.repository import patient_repository


class AppointmentService:
    """Business logic for Appointment module."""

    def create_appointment(
        self,
        db: Session,
        user_id: int,
        appointment_data: AppointmentCreate,
    ) -> Appointment:

        patient = patient_repository.get_by_user_id(
            db,
            user_id,
        )

        if not patient:
            raise NotFoundException(
                "Patient profile not found."
            )

        # Prevent appointments in the past
        if appointment_data.appointment_date < date.today():
            raise ValidationException(
                "Appointment date cannot be in the past."
            )

        # Validate working hours
        if (
            appointment_data.appointment_time < time(9, 0)
            or appointment_data.appointment_time > time(18, 0)
        ):
            raise ValidationException(
                "Appointments can only be booked between 09:00 and 18:00."
            )

        doctor = doctor_repository.get_by_id(
            db,
            appointment_data.doctor_id,
        )

        if not doctor:
            raise NotFoundException(
                "Doctor not found."
            )

        if doctor.hospital_id is None:
            raise ValidationException(
                "Doctor is not assigned to any hospital."
            )

        # Prevent double booking
        existing_appointment = (
            appointment_repository.get_by_doctor_and_datetime(
                db,
                doctor.id,
                appointment_data.appointment_date,
                appointment_data.appointment_time,
            )
        )

        if existing_appointment:
            raise ValidationException(
                "Doctor already has an appointment at this time."
            )

        appointment = Appointment(
            patient_id=patient.id,
            doctor_id=doctor.id,
            hospital_id=doctor.hospital_id,
            appointment_date=appointment_data.appointment_date,
            appointment_time=appointment_data.appointment_time,
            reason=appointment_data.reason,
            notes=appointment_data.notes,
        )

        return appointment_repository.create(
            db,
            appointment,
        )

    def get_appointment(
        self,
        db: Session,
        appointment_id: int,
    ) -> Appointment:

        appointment = appointment_repository.get_by_id(
            db,
            appointment_id,
        )

        if not appointment:
            raise NotFoundException(
                "Appointment not found."
            )

        return appointment

    def get_all_appointments(
        self,
        db: Session,
    ):
        return appointment_repository.get_all(
            db,
        )

    def update_status(
        self,
        db: Session,
        appointment_id: int,
        status_data: AppointmentStatusUpdate,
    ) -> Appointment:

        appointment = self.get_appointment(
            db,
            appointment_id,
        )

        current_status = (
         appointment.status.value
         if hasattr(appointment.status, "value")
         else appointment.status
)

        new_status = status_data.status.value

        allowed_transitions = {
            "Scheduled": ["Completed", "Cancelled"],
            "Completed": [],
            "Cancelled": [],
        }

        if new_status not in allowed_transitions.get(
            current_status,
            [],
        ):
            raise ValidationException(
                f"Cannot change appointment status from '{current_status}' to '{new_status}'."
            )

        appointment.status = status_data.status

        return appointment_repository.update(
            db,
            appointment,
        )

    def delete_appointment(
        self,
        db: Session,
        appointment_id: int,
    ):

        appointment = appointment_repository.get_by_id(
            db,
            appointment_id,
        )

        if not appointment:
            raise NotFoundException(
                "Appointment not found."
            )

        current_status = (
            appointment.status.value
            if hasattr(appointment.status, "value")
            else appointment.status
        )

        current_status = (
    appointment.status.value
    if hasattr(appointment.status, "value")
    else appointment.status
)

        if current_status == "Completed":
            raise ValidationException(
                "Completed appointments cannot be deleted."
            )

        appointment_repository.delete(
            db,
            appointment,
        )

        return {
            "message": "Appointment deleted successfully."
        }


appointment_service = AppointmentService()