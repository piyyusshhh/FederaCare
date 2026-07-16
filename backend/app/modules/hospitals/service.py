from sqlalchemy.orm import Session

from app.modules.hospitals.model import Hospital
from app.modules.hospitals.repository import hospital_repository
from app.modules.hospitals.schema import HospitalCreate


class HospitalService:

    def create_hospital(
        self,
        db: Session,
        hospital_data: HospitalCreate,
    ) -> Hospital:

        if hospital_repository.get_by_email(
            db,
            hospital_data.email,
        ):
            raise ValueError(
                "Hospital email already exists."
            )

        if hospital_repository.get_by_name(
            db,
            hospital_data.name,
        ):
            raise ValueError(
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