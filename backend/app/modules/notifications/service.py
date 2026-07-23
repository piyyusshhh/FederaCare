from sqlalchemy.orm import Session

from app.modules.notifications.model import Notification
from app.modules.notifications.repository import (
    notification_repository,
)
from app.core.exceptions import (
    NotFoundException,
    ValidationException,
)
from app.modules.notifications.schema import (
    NotificationCreate,
    NotificationUpdate,
)
from app.modules.users.repository import user_repository


class NotificationService:
    def create_notification(
        self,
        db: Session,
        notification_data: NotificationCreate,
    ) -> Notification:

        user = user_repository.get_by_id(
            db,
            notification_data.user_id,
        )

        if not user:
            raise NotFoundException("User not found.")

        notification = Notification(
            user_id=notification_data.user_id,
            title=notification_data.title,
            message=notification_data.message,
        )

        return notification_repository.create(
            db,
            notification,
        )

    def get_notification(
        self,
        db: Session,
        notification_id: int,
    ) -> Notification:

        notification = notification_repository.get_by_id(
            db,
            notification_id,
        )

        if not notification:
            raise NotFoundException("Notification not found.")

        return notification

    def get_user_notifications(
        self,
        db: Session,
        user_id: int,
    ):
        return notification_repository.get_by_user(
            db,
            user_id,
        )

    def mark_as_read(
        self,
        db: Session,
        notification_id: int,
        notification_data: NotificationUpdate,
    ):

        notification = self.get_notification(
            db,
            notification_id,
        )

        update_data = notification_data.model_dump(
            exclude_unset=True,
        )

        if not update_data:
            raise ValidationException(
    "No fields provided for update."
)

        for key, value in update_data.items():
            setattr(
                notification,
                key,
                value,
            )

        return notification_repository.update(
            db,
            notification,
        )

    def delete_notification(
        self,
        db: Session,
        notification_id: int,
    ):

        notification = self.get_notification(
            db,
            notification_id,
        )

        notification_repository.delete(
            db,
            notification,
        )

        return {
            "message": "Notification deleted successfully."
        }


notification_service = NotificationService()