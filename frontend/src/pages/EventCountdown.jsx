import { useState, useEffect, useCallback } from 'react';
import { getCountdownEvent } from '../services/api';
import CountdownTimer from '../components/CountdownTimer';
import LoadingState from '../components/LoadingState';

export default function EventCountdown() {
  const [eventData, setEventData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isExpired, setIsExpired] = useState(false);

  const fetchEvent = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getCountdownEvent();
      
      // We expect the API to return registration_deadline as a UTC ISO string or naive string
      // Let's parse it securely as a Date object.
      // If the backend returns '2026-08-30T18:00:00' we assume it's in a known timezone (like UTC or local).
      // Here we parse it assuming it's returned correctly. If it's returning naive IST, we should ideally append '+05:30'.
      // For safety, assuming the backend passes a proper ISO string.
      // If the string lacks a timezone offset, JS parses it as local time. 
      // The prompt suggests we use IST (Asia/Kolkata).
      
      let deadlineStr = data.registration_deadline;
      if (!deadlineStr.endsWith('Z') && !deadlineStr.includes('+')) {
        // Appending IST offset for accuracy per prompt's recommendation
        deadlineStr += '+05:30'; 
      }
      
      const parsedDeadline = new Date(deadlineStr);
      setEventData({ ...data, deadlineObj: parsedDeadline });

      // Check immediate expiry
      if (parsedDeadline.getTime() - new Date().getTime() <= 0) {
        setIsExpired(true);
      }

    } catch (err) {
      setError("Unable to load event details. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchEvent();
  }, [fetchEvent]);

  const handleExpire = useCallback(() => {
    setIsExpired(true);
  }, []);

  if (loading) {
    return <LoadingState />;
  }

  if (error) {
    return (
      <div className="error-container">
        <p className="error-text">{error}</p>
        <button onClick={fetchEvent} className="retry-button">Retry</button>
      </div>
    );
  }

  if (!eventData) return null;

  return (
    <div className="event-dashboard">
      <header className="event-header">
        <h1>EVENT REGISTRATION</h1>
      </header>

      <main className="event-main-card">
        <h2 className="event-name">{eventData.event_name}</h2>
        <p className="event-deadline-text">
          Registration closes on<br />
          <strong>
            {eventData.deadlineObj.toLocaleDateString('en-US', {
              month: 'long',
              day: 'numeric',
              year: 'numeric'
            })} at {eventData.deadlineObj.toLocaleTimeString('en-US', {
              hour: '2-digit',
              minute: '2-digit',
              hour12: false
            })}
          </strong>
        </p>

        <CountdownTimer 
          deadline={eventData.deadlineObj} 
          onExpire={handleExpire} 
        />

        <div className={`status-badge ${isExpired ? 'closed' : 'open'}`}>
          {isExpired ? '🔴 Registration Closed' : '🟢 Registration Open'}
        </div>
      </main>

      <footer className="event-footer">
        Powered by Event Registration System
      </footer>
    </div>
  );
}
