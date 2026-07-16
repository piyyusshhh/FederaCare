from fastapi import FastAPI
from app.core.exceptions.handlers import register_exception_handlers
from app.modules.users.router import router as user_router
from app.middleware.logging import LoggingMiddleware
from app.modules.health.router import router as health_router
from app.modules.patients.router import router as patient_router

app = FastAPI(
    title="FederaCare",
    description="AI-Powered Federated Healthcare Platform",
    version="1.0.0",
)
app.add_middleware(LoggingMiddleware)
register_exception_handlers(app)

app.include_router(user_router)
app.include_router(health_router)
app.include_router(patient_router)