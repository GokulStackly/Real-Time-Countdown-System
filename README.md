# Real-Time Event Registration Countdown System

A full-stack, production-quality countdown system for event registrations. The system ensures the registration deadline is authoritative by keeping it in a MySQL database, serving it via a FastAPI backend, and precisely calculating the remaining time on the React frontend.

## 1. Project Overview
This project demonstrates the complete real-world data flow from a MySQL database to a React frontend. The primary objective is to calculate a real-time countdown against an authoritative server deadline rather than relying on frontend-only data or local storage.

## 2. Architecture
```text
                 MYSQL
                   │
                   ▼
             Events Table
                   │
                   ▼
              FastAPI
                   │
             REST Endpoint
                   │
                   ▼
               React
                   │
             Fetch Deadline
                   │
                   ▼
          Calculate Difference
                   │
                   ▼
          Update Every Second
                   │
                   ▼
        ┌─────────────────────┐
        │ Registration Closed │
        └─────────────────────┘
```

## 3. Technology Stack
- **Backend**: Python, FastAPI, SQLAlchemy, PyMySQL, Pydantic, Uvicorn, python-dotenv
- **Frontend**: React (Vite), JavaScript, CSS, Fetch API
- **Database**: MySQL

## 4. Database Setup
1. Ensure MySQL is running on your system.
2. Open your MySQL client and execute the SQL commands found in `database/schema.sql`:
   ```bash
   mysql -u root -p < database/schema.sql
   ```
   This will create the `event_countdown` database, the `events` table, and insert a sample event.

## 5. Environment Variables
In the `backend` folder, create a `.env` file (you can copy `.env.example`) and configure your database connection:
```
DB_USER=root
DB_PASSWORD=yourpassword
DB_HOST=localhost
DB_PORT=3306
DB_NAME=event_countdown
```

## 6. Backend Setup
1. Navigate to the `backend` directory.
2. Create and activate a virtual environment (optional but recommended):
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Start the FastAPI server:
   ```bash
   uvicorn app.main:app --reload
   ```
The backend will run at `http://localhost:8000`.

## 7. Frontend Setup
1. Navigate to the `frontend` directory.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
The frontend will run at `http://localhost:5173` (or the port Vite provides).

## 8. API Endpoint
**GET** `/api/events/countdown`

Fetches the active event registration details.

## 9. Sample API Response
```json
{
  "success": true,
  "event_name": "Annual Event Registration",
  "registration_deadline": "2026-08-30T18:00:00",
  "status": "OPEN"
}
```

## 10. Countdown Calculation Logic
The core calculation formula used is:
```javascript
Remaining Time = Registration Deadline - Current Time
```
The React component calculates this difference every second using `setInterval()`. By always recalculating against the current browser time `new Date()`, the countdown remains perfectly synced.

## 11. Timezone Handling
The application safely handles timezones. For this project, the registration deadline in MySQL is treated as naive but mapped locally. The React frontend appends the IST (Asia/Kolkata) offset (`+05:30`) to the naive datetime string received from the backend so that `new Date()` parses it accurately regardless of the user's local timezone. 

## 12. Expiry Handling
When `Remaining Time <= 0`, the countdown:
- Immediately stops.
- Clears the interval (`clearInterval`).
- Sets all display values to `00`.
- Displays the **"Registration Closed"** status badge.

## 13. Page Refresh Behavior
Because the remaining time is calculated directly from the fetched database deadline, refreshing the page or closing/reopening the tab will seamlessly resume the countdown exactly where it should be. No local storage is used.

## 14. Test Scenarios
- **Future Deadline**: Displays the countdown actively updating.
- **Deadline Within One Minute**: Days, hours, and minutes become `00`, while seconds count down.
- **Deadline Reached / Past Deadline**: Instantly displays "Registration Closed". Modify the `schema.sql` to test this.
- **Page Refresh**: Time is fetched and calculated properly without restarting.
- **Backend Failure**: Stopping the FastAPI server triggers an "Unable to load event details" error with a retry button.

## 15. Common Errors
- `CORS Error`: Ensure the FastAPI CORS middleware in `main.py` permits the frontend origin (currently set to `*` for development).
- `Database Connection Error`: Ensure your MySQL credentials in `.env` are correct and the server is running.
