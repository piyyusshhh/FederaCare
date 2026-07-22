from sqlalchemy.orm import Session

from app.modules.hospitals.model import Hospital
from app.modules.hospitals.repository import hospital_repository
from app.modules.hospitals.schema import HospitalCreate
from app.core.exceptions import AlreadyExistsException
from app.core.exceptions import AlreadyExistsException

class HospitalService:

    def create_hospital(
        self,
        db: Session,
        hospital_data: HospitalCreate,
    ) -> Hospital:

        existing_email = hospital_repository.get_by_email(
            db,
            hospital_data.email,
        )
        print("EMAIL CHECK:", existing_email)

        existing_name = hospital_repository.get_by_name(
            db,
            hospital_data.name,
        )
        print("NAME CHECK:", existing_name)

        if existing_email:
            raise AlreadyExistsException(
                "Hospital email already exists."
            )

        if existing_name:
            raise AlreadyExistsException(
                "Hospital already exists."
            )

        hospital = Hospital(
            name=hospital_data.name,
            hospital_type=hospital_data.hospital_type,
            address=hospital_data.address,
            city=hospital_data.city,
            state=hospital_data.state,
            phone=hospital_data.phone,
            email=hospital_data.email,
            total_beds=hospital_data.total_beds,
            emergency_available=hospital_data.emergency_available,
        )

        return hospital_repository.create(
            db,
            hospital,
        )

hospital_service = HospitalService()