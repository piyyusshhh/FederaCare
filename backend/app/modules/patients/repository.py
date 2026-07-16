from sqlalchemy.orm import Session

from app.modules.patients.model import Patient


class PatientRepository:

    def create(
        self,
        db: Session,
        patient: Patient,
    ):
        db.add(patient)
        db.commit()
        db.refresh(patient)
        return patient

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