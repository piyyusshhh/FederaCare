import os
import shutil
from uuid import uuid4

from fastapi import UploadFile
from sqlalchemy.orm import Session
from app.core.exceptions import NotFoundException

from app.modules.medical_records.repository import (
    medical_record_repository,
)
from app.modules.uploads.model import UploadedFile
from app.modules.uploads.repository import (
    uploaded_file_repository,
)


UPLOAD_DIR = "uploads"


class UploadService:
    def upload_file(
        self,
        db: Session,
        medical_record_id: int,
        file: UploadFile,
    ):
        medical_record = medical_record_repository.get_by_id(
            db,
            medical_record_id,
        )

        if not medical_record:
            raise NotFoundException(
              "Medical record not found."
        )

        os.makedirs(
            UPLOAD_DIR,
            exist_ok=True,
        )

        unique_filename = (
            f"{uuid4()}_{file.filename}"
        )

        file_path = os.path.join(
            UPLOAD_DIR,
            unique_filename,
        )

        with open(
            file_path,
            "wb",
        ) as buffer:
            shutil.copyfileobj(
                file.file,
                buffer,
            )

        uploaded_file = UploadedFile(
            medical_record_id=medical_record_id,
            file_name=file.filename,
            file_path=file_path,
            file_type=file.content_type,
        )

        return uploaded_file_repository.create(
            db,
            uploaded_file,
        )

    def get_files(
        self,
        db: Session,
        medical_record_id: int,
    ):
        return uploaded_file_repository.get_by_medical_record(
            db,
            medical_record_id,
        )


upload_service = UploadService()