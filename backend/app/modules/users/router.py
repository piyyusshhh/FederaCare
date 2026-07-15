from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.core.response import success_response
from app.db.database import get_db
from app.modules.users.schema import (
    UserCreate,
    UserLogin,
)
from app.modules.users.service import user_service

router = APIRouter(
    prefix="/users",
    tags=["Users"],
)


@router.post("/")
def create_user(
    user: UserCreate,
    db: Session = Depends(get_db),
):
    created_user = user_service.create_user(
        db,
        user,
    )

    return success_response(
        message="User created successfully.",
        data=created_user,
    )


@router.post("/login")
def login_user(
    credentials: UserLogin,
    db: Session = Depends(get_db),
):
    token = user_service.login_user(
        db,
        credentials.email,
        credentials.password,
    )

    return success_response(
        message="Login successful.",
        data={
            "access_token": token,
            "token_type": "bearer",
        },
    )

from app.core.rbac import get_current_user, require_roles

@router.get("/me")
def get_my_profile(
    current_user=Depends(get_current_user),
):
    return current_user


@router.get("/admin")
def admin_only(
    current_user=Depends(require_roles("admin")),
):
    return {
        "message": "Welcome Admin!",
        "user": current_user,
    }

@router.get("/staff")
def staff_only(
    current_user=Depends(
        require_roles("admin", "doctor")
    ),
):
    return {
        "message": "Welcome Staff!",
        "user": current_user,
    }    