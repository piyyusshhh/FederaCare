from typing import Optional

from sqlalchemy.orm import Session

from app.modules.users.model import User


class UserRepository:
    """Handles all database operations for users."""

    def create(
        self,
        db: Session,
        user: User,
    ) -> User:

        db.add(user)
        db.commit()
        db.refresh(user)

        return user

    def get_by_email(
        self,
        db: Session,
        email: str,
    ) -> Optional[User]:

        return (
            db.query(User)
            .filter(User.email == email)
            .first()
        )

    def get_by_id(
        self,
        db: Session,
        user_id: int,
    ) -> Optional[User]:

        return (
            db.query(User)
            .filter(User.id == user_id)
            .first()
        )


# Singleton instance
user_repository = UserRepository()