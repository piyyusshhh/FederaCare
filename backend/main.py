from fastapi import FastAPI
from fastapi import HTTPException, Request
from fastapi.responses import JSONResponse

from app.modules.users.router import router as user_router
from app.middleware.logging import LoggingMiddleware
from app.modules.health.router import router as health_router
from app.modules.patients.router import router as patient_router
from app.modules.doctors.router import router as doctor_router
from app.modules.hospitals.router import router as hospital_router
from app.modules.appointments.router import router as appointment_router
from app.modules.medical_records.router import router as medical_records_router
from app.modules.uploads.router import (router as uploads_router,)
from app.modules.notifications.router import (router as notifications_router,)
from app.core.exceptions import (AlreadyExistsException,NotFoundException,UnauthorizedException,ValidationException,)
from app.core.handlers import register_exception_handlers

app = FastAPI()

register_exception_handlers(app)

app = FastAPI(
    title="FederaCare",
    description="AI-Powered Federated Healthcare Platform",
    version="1.0.0",
)
@app.exception_handler(AlreadyExistsException)
async def already_exists_exception_handler(
    request: Request,
    exc: AlreadyExistsException,
):
    return JSONResponse(
        status_code=400,
        content={
            "success": False,
            "message": exc.message,
        },
    )


@app.exception_handler(NotFoundException)
async def not_found_exception_handler(
    request: Request,
    exc: NotFoundException,
):
    return JSONResponse(
        status_code=404,
        content={
            "success": False,
            "message": exc.message,
        },
    )


@app.exception_handler(UnauthorizedException)
async def unauthorized_exception_handler(
    request: Request,
    exc: UnauthorizedException,
):
    return JSONResponse(
        status_code=401,
        content={
            "success": False,
            "message": exc.message,
        },
    )


@app.exception_handler(ValidationException)
async def validation_exception_handler(
    request: Request,
    exc: ValidationException,
):
    return JSONResponse(
        status_code=422,
        content={
            "success": False,
            "message": exc.message,
        },
    )
app.add_middleware(LoggingMiddleware)


app.include_router(user_router)
app.include_router(health_router)
app.include_router(patient_router)
app.include_router(doctor_router)
app.include_router(hospital_router)
app.include_router(appointment_router)
app.include_router(medical_records_router)
app.include_router(uploads_router,)
app.include_router(notifications_router,)