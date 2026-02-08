export default function TrafficLight({ status }) {
  const lights = [
    { key: "STABLE", color: "#22c55e", label: "GO" },
    { key: "AT RISK", color: "#facc15", label: "CAUTION" },
    { key: "HIGH RISK", color: "#ef4444", label: "NO-GO" }
  ];

  return (
    <div
      className="card"
      style={{
        width: "120px",
        minWidth: "120px",
        padding: "18px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "14px"
      }}
    >
      {lights.map((light) => (
        <div
          key={light.key}
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "4px"
          }}
        >
          <div
            style={{
              width: "22px",
              height: "22px",
              borderRadius: "50%",
              backgroundColor: light.color,
              opacity: status === light.key ? 1 : 0.25,
              boxShadow:
                status === light.key
                  ? `0 0 10px ${light.color}`
                  : "none"
            }}
          />
          <span style={{ fontSize: "0.65rem", opacity: 0.7 }}>
            {light.label}
          </span>
        </div>
      ))}
    </div>
  );
}
