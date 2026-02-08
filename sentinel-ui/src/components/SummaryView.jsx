export default function SummaryView({ data }) {
  if (!data || data.length === 0) {
    return <div className="panel">No transport data available.</div>;
  }

  const temps = data.map(d => d.temp);
  const maxTemp = Math.max(...temps);

  const SAFE_MIN = 2;
  const SAFE_MAX = 8;

  const outsideSafeCount = temps.filter(
    t => t < SAFE_MIN || t > SAFE_MAX
  ).length;

  const totalPoints = temps.length;
  const minutesOutside = outsideSafeCount * 0.5;

  // -------------------------
  // TEMPERATURE STABILITY
  // -------------------------
  const stability =
    totalPoints === 0
      ? 100
      : Math.round(
          ((totalPoints - outsideSafeCount) / totalPoints) * 100
        );

  const stabilityColor =
    stability < 70 ? "#ef4444" :
    stability < 90 ? "#facc15" :
                     "#22c55e";

  // -------------------------
  // PER-METRIC COLORS
  // -------------------------
  const tempColor =
    maxTemp > 28 ? "#ef4444" :
    maxTemp > 8  ? "#facc15" :
                   "#22c55e";

  const timeColor =
    minutesOutside > 15 ? "#ef4444" :
    minutesOutside > 5  ? "#facc15" :
                           "#22c55e";

  // -------------------------
  // OVERALL ASSESSMENT
  // -------------------------
  const assessment =
    maxTemp > 32
      ? "FAIL"
      : maxTemp > 28
      ? "REVIEW"
      : "PASS";

  const assessmentColor =
    assessment === "PASS"
      ? "#22c55e"
      : assessment === "REVIEW"
      ? "#facc15"
      : "#ef4444";

  return (
    <div className="panel">
      <h2>Transport Summary</h2>

      <div className="cards">
        <div className="card">
          <div className="label">Max Temperature</div>
          <div className="value" style={{ color: tempColor }}>
            {maxTemp.toFixed(1)} °C
          </div>
        </div>

        <div className="card">
          <div className="label">Time Outside Safe Range</div>
          <div className="value" style={{ color: timeColor }}>
            {minutesOutside.toFixed(1)} min
          </div>
        </div>

        <div className="card">
          <div className="label">Temperature Stability</div>
          <div className="value" style={{ color: stabilityColor }}>
            {stability}%
          </div>
        </div>
      </div>

      <div
        className={`assessment ${assessment.toLowerCase()}`}
        style={{
          marginTop: "20px",
          padding: "14px",
          borderRadius: "12px",
          fontWeight: 600,
          color: assessmentColor,
          background: `${assessmentColor}22`,
          border: `1px solid ${assessmentColor}`
        }}
      >
        Final Transport Assessment: {assessment}
      </div>
    </div>
  );
}
