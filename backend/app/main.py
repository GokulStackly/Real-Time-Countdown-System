from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes import event

app = FastAPI(title="Event Countdown API")

# Configure CORS so the React frontend can fetch data
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # For production, restrict this to the frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(event.router)

@app.get("/")
def read_root():
    return {"message": "Welcome to Event Countdown API. Access /api/events/countdown"}
