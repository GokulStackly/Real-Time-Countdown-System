import { useState, useEffect } from 'react';
import CountdownCard from './CountdownCard';

export default function CountdownTimer({ deadline, onExpire }) {
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  function calculateTimeLeft() {
    // Current time according to browser
    const now = new Date();
    // Compare deadline vs now
    const difference = deadline.getTime() - now.getTime();

    if (difference <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0, expired: true };
    }

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
      expired: false
    };
  }

  useEffect(() => {
    // Initial check
    const initialTimeLeft = calculateTimeLeft();
    setTimeLeft(initialTimeLeft);
    if (initialTimeLeft.expired) {
      onExpire();
      return;
    }

    // Update every second
    const timerId = setInterval(() => {
      const newTimeLeft = calculateTimeLeft();
      setTimeLeft(newTimeLeft);

      if (newTimeLeft.expired) {
        clearInterval(timerId);
        onExpire();
      }
    }, 1000);

    // Cleanup interval on unmount
    return () => clearInterval(timerId);
  }, [deadline, onExpire]);

  return (
    <div className="countdown-grid">
      <CountdownCard label="Days" value={timeLeft.days} />
      <CountdownCard label="Hours" value={timeLeft.hours} />
      <CountdownCard label="Minutes" value={timeLeft.minutes} />
      <CountdownCard label="Seconds" value={timeLeft.seconds} />
    </div>
  );
}
