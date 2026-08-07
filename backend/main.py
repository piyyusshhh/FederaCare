from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.handlers import register_exception_handlers
from app.core.settings import settings
from app.middleware.logging import LoggingMiddleware
from app.modules.appointments.router import router as appointment_router
from app.modules.doctors.router import router as doctor_router
from app.modules.health.router import router as health_router
from app.modules.hospitals.router import router as hospital_router
from app.modules.medical_records.router import (
    router as medical_records_router,
)
from app.modules.notifications.router import (
    router as notifications_router,
)
from app.modules.patients.router import router as patient_router
from app.modules.uploads.router import (
    router as uploads_router,
)
from app.modules.users.router import router as user_router

app = FastAPI(
    title="FederaCare",
    description="AI-Powered Federated Healthcare Platform",
    version="1.0.0",
)

# Register global exception handlers
register_exception_handlers(app)

# CORS must be outermost so preflight OPTIONS from the Next.js origin
# receives Access-Control-* headers before any other middleware runs.
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origin_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
    expose_headers=["X-Request-Id"],
)

# Register middleware
app.add_middleware(LoggingMiddleware)

# Register routers
app.include_router(health_router)
app.include_router(user_router)
app.include_router(patient_router)
app.include_router(doctor_router)
app.include_router(hospital_router)
app.include_router(appointment_router)
app.include_router(medical_records_router)
app.include_router(uploads_router)
app.include_router(notifications_router)
