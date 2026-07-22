from sqlalchemy.orm import Session

from app.modules.patients.model import Patient
from app.modules.patients.repository import patient_repository
from app.core.exceptions import AlreadyExistsException
from app.modules.patients.schema import (
    PatientCreate,
    PatientUpdate,
)


class PatientService:
    """Business logic for Patient module."""

    def create_patient(
        self,
        db: Session,
        user_id: int,
        patient_data: PatientCreate,
    ) -> Patient:

        existing_patient = patient_repository.get_by_user_id(
            db,
            user_id,
        )

        if existing_patient:
            raise AlreadyExistsException(
               "Patient profile already exists."
            )

        patient = Patient(
            user_id=user_id,
            date_of_birth=patient_data.date_of_birth,
            gender=patient_data.gender,
            blood_group=patient_data.blood_group,
            height=patient_data.height,
            weight=patient_data.weight,
            emergency_contact=patient_data.emergency_contact,
            allergies=patient_data.allergies,
        )

        return patient_repository.create(
            db,
            patient,
        )


patient_service = PatientService()