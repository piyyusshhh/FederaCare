from sqlalchemy.orm import Session

from app.common.base_repository import BaseRepository
from app.modules.patients.model import Patient


class PatientRepository(BaseRepository[Patient]):

    def __init__(self):
        super().__init__(Patient)

    def get_by_user_id(
        self,
        db: Session,
        user_id: int,
    ):
        return (
            db.query(Patient)
            .filter(Patient.user_id == user_id)
            .first()
        )


patient_repository = PatientRepository()