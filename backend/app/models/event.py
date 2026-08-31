from sqlalchemy import Column, Integer, String, DateTime, Enum
from app.database import Base
from datetime import datetime

class Event(Base):
    __tablename__ = "events"

    id = Column(Integer, primary_key=True, index=True)
    event_name = Column(String(255), nullable=False)
    registration_deadline = Column(DateTime, nullable=False)
    status = Column(Enum('OPEN', 'CLOSED'), default='OPEN')
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
