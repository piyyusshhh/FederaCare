from typing import List

from fastapi import (
    APIRouter,
    Depends,
    File,
    HTTPException,
    UploadFile,
)
from sqlalchemy.orm import Session

from app.db.database import get_db
from app.modules.uploads.schema import (
    UploadedFileResponse,
)
from app.modules.uploads.service import (
    upload_service,
)

router = APIRouter(
    prefix="/uploads",
    tags=["Uploads"],
)


@router.post(
    "/{medical_record_id}",
    response_model=UploadedFileResponse,
)
def upload_medical_file(
    medical_record_id: int,
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
):
    try:
        return upload_service.upload_file(
            db,
            medical_record_id,
            file,
        )
    except ValueError as e:
        raise HTTPException(
            status_code=404,
            detail=str(e),
        )


@router.get(
    "/{medical_record_id}",
    response_model=List[UploadedFileResponse],
)
def get_uploaded_files(
    medical_record_id: int,
    db: Session = Depends(get_db),
):
    return upload_service.get_files(
        db,
        medical_record_id,
    )