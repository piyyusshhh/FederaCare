from typing import List

from fastapi import (
    APIRouter,
    Depends,
    status,
)
from sqlalchemy.orm import Session

from app.db.database import get_db
from app.modules.notifications.schema import (
    NotificationCreate,
    NotificationResponse,
    NotificationUpdate,
)
from app.modules.notifications.service import (
    notification_service,
)

router = APIRouter(
    prefix="/notifications",
    tags=["Notifications"],
)


@router.post(
    "",
    response_model=NotificationResponse,
    status_code=status.HTTP_201_CREATED,
)
def create_notification(
    notification: NotificationCreate,
    db: Session = Depends(get_db),
):
   
        return notification_service.create_notification(
            db,
            notification,
        )
    


@router.get(
    "/user/{user_id}",
    response_model=List[NotificationResponse],
)
def get_user_notifications(
    user_id: int,
    db: Session = Depends(get_db),
):
    return notification_service.get_user_notifications(
        db,
        user_id,
    )


@router.get(
    "/{notification_id}",
    response_model=NotificationResponse,
)
def get_notification(
    notification_id: int,
    db: Session = Depends(get_db),
):
   
        return notification_service.get_notification(
            db,
            notification_id,
        )
    


@router.put(
    "/{notification_id}",
    response_model=NotificationResponse,
)
def mark_notification_as_read(
    notification_id: int,
    notification: NotificationUpdate,
    db: Session = Depends(get_db),
):
    
        return notification_service.mark_as_read(
            db,
            notification_id,
            notification,
        )
  

@router.delete(
    "/{notification_id}",
)
def delete_notification(
    notification_id: int,
    db: Session = Depends(get_db),
):

        return notification_service.delete_notification(
            db,
            notification_id,
        )
  