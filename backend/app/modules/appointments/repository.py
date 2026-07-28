from sqlalchemy.orm import Session

from app.common.base_repository import BaseRepository

from .model import Appointment


class AppointmentRepository(BaseRepository):
    def __init__(self):
        super().__init__(Appointment)

    def get_all(self, db: Session):
        return (
            db.query(Appointment)
            .order_by(
                Appointment.appointment_date.asc(),
                Appointment.appointment_time.asc(),
            )
            .all()
        )

    def get_by_patient_id(self, db: Session, patient_id: int):
        return (
            db.query(Appointment)
            .filter(Appointment.patient_id == patient_id)
            .order_by(
                Appointment.appointment_date.asc(),
                Appointment.appointment_time.asc(),
            )
            .all()
        )

    def get_by_doctor_id(self, db: Session, doctor_id: int):
        return (
            db.query(Appointment)
            .filter(Appointment.doctor_id == doctor_id)
            .order_by(
                Appointment.appointment_date.asc(),
                Appointment.appointment_time.asc(),
            )
            .all()
        )

    def get_by_hospital_id(self, db: Session, hospital_id: int):
        return (
            db.query(Appointment)
            .filter(Appointment.hospital_id == hospital_id)
            .order_by(
                Appointment.appointment_date.asc(),
                Appointment.appointment_time.asc(),
            )
            .all()
        )

    def get_by_status(self, db: Session, status: str):
        return (
            db.query(Appointment)
            .filter(Appointment.status == status)
            .order_by(
                Appointment.appointment_date.asc(),
                Appointment.appointment_time.asc(),
            )
            .all()
        )

    def get_by_doctor_and_datetime(
        self,
        db: Session,
        doctor_id: int,
        appointment_date,
        appointment_time,
    ):
        return (
            db.query(Appointment)
            .filter(
                Appointment.doctor_id == doctor_id,
                Appointment.appointment_date == appointment_date,
                Appointment.appointment_time == appointment_time,
            )
            .first()
        )


appointment_repository = AppointmentRepository()
