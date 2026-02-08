import IntroScene from "./IntroScene";

export default function HomeIntro({ onEnter }) {
  return (
    <div
      className="app-bg"
      style={{
        position: "fixed",
        inset: 0,
        overflow: "hidden",
        zIndex: 10
      }}
    >
      {/* 3D Kidney Scene */}
      <IntroScene />

      {/* SYSTEM STATUS OVERLAY */}
      <div
        style={{
          position: "absolute",
          top: "32px",
          right: "32px",
          background: "rgba(15, 23, 42, 0.85)",
          border: "1px solid rgba(148,163,184,0.25)",
          borderRadius: "14px",
          padding: "14px 18px",
          fontSize: "14px",
          backdropFilter: "blur(6px)"
        }}
      >
        <div style={{ fontWeight: 600, marginBottom: "6px" }}>
          SYSTEM STATUS
        </div>

        {[
          "Sensors Online",
          "Temperature Tracking Active",
          "Viability Engine Ready"
        ].map((text, i) => (
          <div
            key={text}
            style={{
              color: "#22c55e",
              display: "flex",
              alignItems: "center",
              gap: "6px"
            }}
          >
            <span
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                background: "#22c55e",
                animation: `pulse 1.8s ease-in-out ${i * 0.3}s infinite`
              }}
            />
            {text}
          </div>
        ))}
      </div>

      {/* MISSION + METRICS */}
      <div
        style={{
          position: "absolute",
          bottom: "155px",
          width: "100%",
          textAlign: "center",
          pointerEvents: "none"
        }}
      >
        <div
          style={{
            fontSize: "18px",
            color: "#e5e7eb",
            marginBottom: "16px",
            opacity: 0.85
          }}
        >
          Reducing preventable organ discard through real-time insight
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "28px",
            fontSize: "15px",
            color: "#cbd5e1",
            opacity: 0.75
          }}
        >
          <div>🌡 Temperature</div>
          <div>⏱ Transport Time</div>
          <div>🧠 Viability</div>
        </div>
      </div>

      {/* ACTION BUTTON */}
      <div
        style={{
          position: "absolute",
          bottom: "48px",
          width: "100%",
          display: "flex",
          justifyContent: "center"
        }}
      >
        <button
          className="btn-primary"
          onClick={onEnter}
          style={{
            padding: "12px 36px",
            fontSize: "16px",
            maxWidth: "340px",
            width: "100%",
            borderRadius: "999px"
          }}
        >
          Begin Viability Monitoring
        </button>
      </div>

      {/* Pulse animation */}
      <style>
        {`
          @keyframes pulse {
            0% { opacity: 0.4; }
            50% { opacity: 1; }
            100% { opacity: 0.4; }
          }
        `}
      </style>
    </div>
  );
}
