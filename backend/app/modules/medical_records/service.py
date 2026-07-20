from datetime import date

from sqlalchemy.orm import Session

from app.modules.doctors.repository import doctor_repository
from app.modules.medical_records.model import MedicalRecord
from app.modules.medical_records.repository import (
    medical_record_repository,
)
from app.modules.medical_records.schema import (
    MedicalRecordCreate,
    MedicalRecordUpdate,
)
from app.modules.patients.repository import patient_repository


class MedicalRecordService:
    """Business logic for Medical Records."""

    def create_record(
        self,
        db: Session,
        record_data: MedicalRecordCreate,
    ) -> MedicalRecord:

        patient = patient_repository.get_by_id(
            db,
            record_data.patient_id,
        )

        if not patient:
            raise ValueError(
                "Patient not found."
            )

        doctor = doctor_repository.get_by_id(
            db,
            record_data.doctor_id,
        )

        if not doctor:
            raise ValueError(
                "Doctor not found."
            )
        if not record_data.diagnosis.strip():
            raise ValueError(
               "Diagnosis cannot be empty."
            )    

        if (
            record_data.follow_up_date
            and record_data.follow_up_date < date.today()
        ):
            raise ValueError(
                "Follow-up date cannot be in the past."
            )

        record = MedicalRecord(
            patient_id=record_data.patient_id,
            doctor_id=record_data.doctor_id,
            diagnosis=record_data.diagnosis,
            prescription=record_data.prescription,
            notes=record_data.notes,
            follow_up_date=record_data.follow_up_date,
        )

        return medical_record_repository.create(
            db,
            record,
        )

    def get_record(
        self,
        db: Session,
        record_id: int,
    ) -> MedicalRecord:

        record = medical_record_repository.get_by_id(
            db,
            record_id,
        )

        if not record:
            raise ValueError(
                "Medical record not found."
            )

        return record

    def get_all_records(
        self,
        db: Session,
    ):
        return medical_record_repository.get_all(
            db,
        )

    def get_patient_records(
        self,
        db: Session,
        patient_id: int,
    ):
        return medical_record_repository.get_by_patient_id(
            db,
            patient_id,
        )

    def get_doctor_records(
        self,
        db: Session,
        doctor_id: int,
    ):
        return medical_record_repository.get_by_doctor_id(
            db,
            doctor_id,
        )

    def update_record(
        self,
        db: Session,
        record_id: int,
        record_data: MedicalRecordUpdate,
    ) -> MedicalRecord:

        record = self.get_record(
            db,
            record_id,
        )

        update_data = record_data.model_dump(
            exclude_unset=True,
        )
        if not update_data:
         raise ValueError(
        "No fields provided for update."
    )
        if (
            "follow_up_date" in update_data
            and update_data["follow_up_date"]
            and update_data["follow_up_date"] < date.today()
        ):
            raise ValueError(
                "Follow-up date cannot be in the past."
            )

        for key, value in update_data.items():
            setattr(
                record,
                key,
                value,
            )

        return medical_record_repository.update(
            db,
            record,
        )

    def delete_record(
        self,
        db: Session,
        record_id: int,
    ):
        record = self.get_record(
            db,
            record_id,
        )

        medical_record_repository.delete(
            db,
            record,
        )

        return {
            "message": "Medical record deleted successfully."
        }


medical_record_service = MedicalRecordService()