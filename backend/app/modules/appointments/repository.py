from sqlalchemy.orm import Session

from app.common.base_repository import BaseRepository
from app.modules.appointments.model import Appointment


class AppointmentRepository(BaseRepository[Appointment]):

    def __init__(self):
        super().__init__(Appointment)

    def get_by_patient_id(
        self,
        db: Session,
        patient_id: int,
    ):
        return (
            db.query(Appointment)
            .filter(
                Appointment.patient_id == patient_id,
            )
            .all()
        )

    def get_by_doctor_id(
        self,
        db: Session,
        doctor_id: int,
    ):
        return (
            db.query(Appointment)
            .filter(
                Appointment.doctor_id == doctor_id,
            )
            .all()
        )

    def get_by_hospital_id(
        self,
        db: Session,
        hospital_id: int,
    ):
        return (
            db.query(Appointment)
            .filter(
                Appointment.hospital_id == hospital_id,
            )
            .all()
        )

    def get_by_status(
        self,
        db: Session,
        status: str,
    ):
        return (
            db.query(Appointment)
            .filter(
                Appointment.status == status,
            )
            .all()
        )


appointment_repository = AppointmentRepository()