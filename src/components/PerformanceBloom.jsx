export default function PerformanceBloom({ percentage = 0 }) {
  return (
    <div className="performance-bloom-track">
      <div className="performance-bloom-fill" style={{ width: `${percentage}%` }} />
    </div>
  );
}
