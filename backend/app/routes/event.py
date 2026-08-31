from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.database import get_db
from app.services.event_service import get_active_event
from app.schemas.event import EventResponse, ErrorResponse

router = APIRouter(
    prefix="/api/events",
    tags=["events"]
)

@router.get("/countdown", response_model=EventResponse, responses={404: {"model": ErrorResponse}, 500: {"model": ErrorResponse}})
def get_countdown(db: Session = Depends(get_db)):
    try:
        event_response = get_active_event(db)
        if not event_response:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="No active event found."
            )
        return event_response
    except HTTPException:
        raise
    except Exception as e:
        print(f"Database error: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Unable to connect to the database or retrieve event."
        )
