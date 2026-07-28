from datetime import datetime
from typing import Optional

from pydantic import BaseModel, ConfigDict, Field


class NotificationCreate(BaseModel):
    user_id: int = Field(..., example=1)
    title: str = Field(..., example="Appointment Reminder")
    message: str = Field(
        ...,
        example="You have an appointment tomorrow at 10:00 AM.",
    )


class NotificationUpdate(BaseModel):
    is_read: Optional[bool] = None


class NotificationResponse(BaseModel):
    model_config = ConfigDict(
        from_attributes=True,
    )

    id: int
    user_id: int
    title: str
    message: str
    is_read: bool
    created_at: datetime
