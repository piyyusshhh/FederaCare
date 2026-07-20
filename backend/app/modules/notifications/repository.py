from sqlalchemy.orm import Session

from app.common.base_repository import BaseRepository
from app.modules.notifications.model import Notification


class NotificationRepository(
    BaseRepository[Notification]
):
    def __init__(self):
        super().__init__(Notification)

    def get_by_user(
        self,
        db: Session,
        user_id: int,
    ):
        return (
            db.query(Notification)
            .filter(Notification.user_id == user_id)
            .order_by(Notification.created_at.desc())
            .all()
        )


notification_repository = NotificationRepository()