from sqlalchemy.orm import Session

from app.common.base_repository import BaseRepository
from app.modules.hospitals.model import Hospital


class HospitalRepository(BaseRepository[Hospital]):

    def __init__(self):
        super().__init__(Hospital)

    def get_by_email(
        self,
        db: Session,
        email: str,
    ):
        return (
            db.query(Hospital)
            .filter(Hospital.email == email)
            .first()
        )

    def get_by_name(
        self,
        db: Session,
        name: str,
    ):
        return (
            db.query(Hospital)
            .filter(Hospital.name == name)
            .first()
        )


hospital_repository = HospitalRepository()