from sqlalchemy.orm import Session

from app.common.base_repository import BaseRepository
from app.modules.medical_records.model import MedicalRecord


class MedicalRecordRepository(
    BaseRepository[MedicalRecord],
):
    def __init__(self):
        super().__init__(MedicalRecord)

    def get_by_patient_id(
        self,
        db: Session,
        patient_id: int,
    ):
        return (
            db.query(MedicalRecord)
            .filter(
                MedicalRecord.patient_id == patient_id
            )
            .order_by(
                MedicalRecord.created_at.desc()
            )
            .all()
        )

    def get_by_doctor_id(
        self,
        db: Session,
        doctor_id: int,
    ):
        return (
            db.query(MedicalRecord)
            .filter(
                MedicalRecord.doctor_id == doctor_id
            )
            .order_by(
                MedicalRecord.created_at.desc()
            )
            .all()
        )


medical_record_repository = MedicalRecordRepository()