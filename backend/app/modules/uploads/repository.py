from sqlalchemy.orm import Session

from app.common.base_repository import BaseRepository
from app.modules.uploads.model import UploadedFile


class UploadedFileRepository(
    BaseRepository[UploadedFile]
):
    def __init__(self):
        super().__init__(UploadedFile)

    def get_by_medical_record(
        self,
        db: Session,
        medical_record_id: int,
    ):
        return (
            db.query(UploadedFile)
            .filter(
                UploadedFile.medical_record_id
                == medical_record_id
            )
            .all()
        )


uploaded_file_repository = UploadedFileRepository()