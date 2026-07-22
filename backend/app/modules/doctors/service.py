from sqlalchemy.orm import Session

from app.modules.doctors.model import Doctor
from app.modules.doctors.repository import doctor_repository
from app.modules.doctors.schema import DoctorCreate
from app.core.exceptions import AlreadyExistsException


class DoctorService:

    def create_doctor(
        self,
        db: Session,
        user_id: int,
        doctor_data: DoctorCreate,
    ) -> Doctor:

        existing = doctor_repository.get_by_user_id(
            db,
            user_id,
        )

        if existing:
          raise AlreadyExistsException(
             "Doctor profile already exists."
         )

        doctor = Doctor(
            user_id=user_id,
            specialization=doctor_data.specialization,
            experience=doctor_data.experience,
            qualification=doctor_data.qualification,
            consultation_fee=doctor_data.consultation_fee,
            availability=doctor_data.availability,
        )

        return doctor_repository.create(
            db,
            doctor,
        )


doctor_service = DoctorService()