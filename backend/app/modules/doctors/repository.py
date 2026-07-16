from sqlalchemy.orm import Session

from app.common.base_repository import BaseRepository
from app.modules.doctors.model import Doctor


class DoctorRepository(BaseRepository[Doctor]):

    def __init__(self):
        super().__init__(Doctor)

    def get_by_user_id(
        self,
        db: Session,
        user_id: int,
    ):
        return (
            db.query(Doctor)
            .filter(Doctor.user_id == user_id)
            .first()
        )


doctor_repository = DoctorRepository()