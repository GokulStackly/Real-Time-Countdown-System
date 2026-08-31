export default function CountdownCard({ label, value }) {
  // Pad value with a leading zero if less than 10
  const formattedValue = String(value).padStart(2, '0');

  return (
    <div className="countdown-card">
      <div className="countdown-value">{formattedValue}</div>
      <div className="countdown-label">{label.toUpperCase()}</div>
    </div>
  );
}
