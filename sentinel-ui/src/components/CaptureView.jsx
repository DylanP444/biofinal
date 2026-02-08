import { useState } from "react";

export default function CaptureView({ onCapture }) {
  const [file, setFile] = useState(null);

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    if (selected) setFile(selected);
  };

  return (
    <div className="app-bg-organs">
      <div className="page-content">

        {/* HEADER */}
        <div
          className="card"
          style={{
            textAlign: "center",
            marginBottom: "28px",
            padding: "28px",
            boxShadow: "0 0 40px rgba(59,130,246,0.15)"
          }}
        >
          <h1 style={{ fontSize: "32px", marginBottom: "8px" }}>
            KidneyCare
          </h1>
          <p style={{ opacity: 0.8 }}>
            Kidney viability monitoring during organ transport
          </p>
        </div>

        {/* INTAKE CARD */}
        <div
          className="card"
          style={{
            padding: "32px",
            position: "relative",
            overflow: "hidden"
          }}
        >
          <h2 style={{ marginBottom: "6px" }}>Kidney Intake</h2>

          <p style={{ opacity: 0.75, marginBottom: "18px" }}>
            Upload an image of the donor kidney to establish a visual baseline.
          </p>

          {/* SCAN LINE OVERLAY */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              pointerEvents: "none",
              background:
                "linear-gradient(to bottom, transparent, rgba(59,130,246,0.25), transparent)",
              animation: "scanline 2.6s linear infinite",
              opacity: file ? 0.7 : 0.35
            }}
          />

          {/* UPLOAD ZONE */}
          <label
            style={{
              display: "block",
              padding: "26px",
              borderRadius: "14px",
              background: "rgba(2,6,23,0.6)",
              border: "1px dashed rgba(148,163,184,0.4)",
              textAlign: "center",
              cursor: "pointer",
              position: "relative",
              zIndex: 2,
              transition: "box-shadow 0.3s ease",
              boxShadow: file
                ? "0 0 30px rgba(34,197,94,0.45)"
                : "none"
            }}
          >
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              style={{ display: "none" }}
            />

            {!file ? (
              <>
                <div style={{ fontSize: "20px", marginBottom: "6px" }}>
                  Upload Kidney Image
                </div>
                <div style={{ opacity: 0.7, fontSize: "14px" }}>
                  Click to browse or drag & drop
                </div>
              </>
            ) : (
              <>
                <div
                  style={{
                    fontSize: "18px",
                    color: "#22c55e",
                    marginBottom: "4px"
                  }}
                >
                  Baseline Image Ready
                </div>
                <div style={{ opacity: 0.75, fontSize: "14px" }}>
                  {file.name}
                </div>
              </>
            )}
          </label>

          {/* ACTION BUTTON */}
          <button
            className="btn-primary"
            disabled={!file}
            onClick={onCapture}
            style={{
              marginTop: "26px",
              fontSize: "16px",
              opacity: file ? 1 : 0.5
            }}
          >
            Begin Transport Monitoring
          </button>
        </div>
      </div>

      {/* SCAN LINE ANIMATION */}
      <style>
        {`
          @keyframes scanline {
            0%   { transform: translateY(-100%); }
            100% { transform: translateY(100%); }
          }
        `}
      </style>
    </div>
  );
}
