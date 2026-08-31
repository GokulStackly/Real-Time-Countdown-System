from pydantic import BaseModel
from datetime import datetime
from typing import Optional

class EventResponse(BaseModel):
    success: bool
    event_name: str
    registration_deadline: datetime
    status: str

    class Config:
        from_attributes = True

class ErrorResponse(BaseModel):
    success: bool
    message: str
