from fastapi import FastAPI
from app.core.exceptions.handlers import register_exception_handlers
from app.modules.users.router import router as user_router

app = FastAPI(
    title="FederaCare",
    description="AI-Powered Federated Healthcare Platform",
    version="1.0.0",
)
register_exception_handlers(app)

app.include_router(user_router)