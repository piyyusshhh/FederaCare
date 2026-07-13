from sqlalchemy.orm import Session

from app.modules.users.model import User
from app.modules.users.repository import user_repository
from app.modules.users.schema import UserCreate


class UserService:
    """Contains business logic for users."""

    def create_user(
        self,
        db: Session,
        user_data: UserCreate,
    ) -> User:

        existing_user = user_repository.get_by_email(
            db,
            user_data.email,
        )

        if existing_user:
            raise ValueError("Email already exists.")

        user = User(
            full_name=user_data.full_name,
            email=user_data.email,
            hashed_password=user_data.password,  # Temporary
        )

        return user_repository.create(
            db,
            user,
        )


user_service = UserService()