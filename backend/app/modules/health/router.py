from fastapi import APIRouter

router = APIRouter(
    prefix="/health",
    tags=["Health"],
)


@router.get("/")
def health_check():
    return {
        "status": "healthy",
        "service": "FederaCare API",
        "version": "1.0.0",
    }

import platform

from app.core.settings import settings


@router.get("/info")
def app_info():
    return {
        "application": "FederaCare",
        "version": "1.0.0",
        "environment": settings.environment,
        "framework": "FastAPI",
        "python_version": platform.python_version(),
        "api_status": "running",
    }    