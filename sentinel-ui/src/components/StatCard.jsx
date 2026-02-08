export default function StatCard({ label, value, status, highlight, large }) {
  return (
    <div
      className="card"
      style={{
        textAlign: "center",
        padding: large ? "36px" : "24px",
        borderColor: highlight ? "#facc15" : undefined
      }}
    >
      <div style={{ opacity: 0.7, marginBottom: "6px" }}>{label}</div>

      <div style={{
        fontSize: large ? "3rem" : "1.6rem",
        fontWeight: 700
      }}>
        {value}
      </div>

      {status && (
        <div style={{ marginTop: "8px", opacity: 0.8 }}>
          {status}
        </div>
      )}
    </div>
  );
}
