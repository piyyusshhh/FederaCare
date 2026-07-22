from sqlalchemy.orm import Session

from app.core.exceptions import (
    AlreadyExistsException,
    UnauthorizedException,
)
from app.core.security import (
    create_access_token,
    hash_password,
    verify_password,
)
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
            raise AlreadyExistsException(
                "Email already exists."
            )

        user = User(
            full_name=user_data.full_name,
            email=user_data.email,
            hashed_password=hash_password(
                user_data.password
            ),
            role="patient",
        )

        return user_repository.create(
            db,
            user,
        )

    def login_user(
        self,
        db: Session,
        email: str,
        password: str,
    ) -> str:

        user = user_repository.get_by_email(
            db,
            email,
        )

        if not user:
            raise UnauthorizedException(
                "Invalid email or password."
            )

        if not verify_password(
            password,
            user.hashed_password,
        ):
            raise UnauthorizedException(
                "Invalid email or password."
            )

        return create_access_token(
            user_id=user.id,
            subject=user.email,
            role=user.role,
        )


user_service = UserService()