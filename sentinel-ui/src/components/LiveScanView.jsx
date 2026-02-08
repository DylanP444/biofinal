import { useEffect, useRef, useState } from "react";

export default function LiveScanView({ onConfirm, onDetections }) {
  const videoRef = useRef(null);
  const overlayRef = useRef(null);
  const captureRef = useRef(null);
  const [ready, setReady] = useState(false);

  // Start webcam at FIXED resolution
  useEffect(() => {
    navigator.mediaDevices.getUserMedia({
      video: {
        width: { ideal: 1280 },
        height: { ideal: 720 }
      }
    }).then(stream => {
      videoRef.current.srcObject = stream;
    });
  }, []);

  // Detection loop
  useEffect(() => {
    if (!ready) return;

    const interval = setInterval(async () => {
      const video = videoRef.current;
      const capture = captureRef.current;
      const ctx = capture.getContext("2d");

      // Lock capture to true video resolution
      capture.width = video.videoWidth;
      capture.height = video.videoHeight;
      ctx.drawImage(video, 0, 0);

      const image = capture.toDataURL("image/jpeg");

      const res = await fetch("http://localhost:8000/detect", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ image })
      });

      const detections = await res.json();
      drawDetections(detections);
      onDetections?.(detections);

    }, 160);

    return () => clearInterval(interval);
  }, [ready]);

  function drawDetections(detections) {
    const video = videoRef.current;
    const canvas = overlayRef.current;
    const ctx = canvas.getContext("2d");

    // 🔒 CRITICAL: canvas EXACTLY matches video pixels
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    detections.forEach(d => {
      const color = d.label === "necrosis" ? "#ff2b2b" : "#2bff6a";
      const len = 25;

      ctx.strokeStyle = color;
      ctx.lineWidth = 4;

      // Top-left corner
      ctx.beginPath();
      ctx.moveTo(d.x1, d.y1 + len);
      ctx.lineTo(d.x1, d.y1);
      ctx.lineTo(d.x1 + len, d.y1);
      ctx.stroke();

      // Bottom-right corner
      ctx.beginPath();
      ctx.moveTo(d.x2, d.y2 - len);
      ctx.lineTo(d.x2, d.y2);
      ctx.lineTo(d.x2 - len, d.y2);
      ctx.stroke();

      // Label
      ctx.fillStyle = color;
      ctx.font = "16px monospace";
      ctx.fillText(
        `${d.label.toUpperCase()} ${Math.round(d.confidence * 100)}%`,
        d.x1,
        d.y1 - 10
      );
    });
  }

  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center"
    }}>
      <h2>Live Optical Biopsy</h2>

      {/* CENTERED, NOT SCALED */}
      <div style={{ position: "relative" }}>
        <video
          ref={videoRef}
          autoPlay
          muted
          onLoadedData={() => setReady(true)}
          style={{
            display: "block",
            borderRadius: 12
          }}
        />

        <canvas
          ref={overlayRef}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            pointerEvents: "none"
          }}
        />

        <canvas ref={captureRef} style={{ display: "none" }} />
      </div>

      <button style={{ marginTop: 20 }} onClick={onConfirm}>
        Confirm & Start Monitoring
      </button>
    </div>
  );
}
