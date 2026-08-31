from sqlalchemy.orm import Session
from app.models.event import Event
from app.schemas.event import EventResponse

def get_active_event(db: Session):
    # Fetch the most recently created event
    event = db.query(Event).order_by(Event.id.desc()).first()
    
    if not event:
        return None
    
    return EventResponse(
        success=True,
        event_name=event.event_name,
        registration_deadline=event.registration_deadline,
        status=event.status
    )
