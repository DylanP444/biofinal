import { useState } from "react";
import "./App.css";

// Existing components
import HomeIntro from "./components/HomeIntro";
import TempChart from "./components/TempChart";
import StatCard from "./components/StatCard";
import AlertBanner from "./components/AlertBanner";
import SummaryView from "./components/SummaryView";
import TrafficLight from "./components/TrafficLight";

// New live scan component
import LiveScanView from "./components/LiveScanView";

// Fake sensor hook
import { useFakeSensor } from "./hooks/useFakeSensor";

/* -------------------------------
   Kidney Viability Index (KVI)
-------------------------------- */
function computeKVI(data, detections) {
  if (data.length === 0) return 100;

  const latest = data[data.length - 1];
  let score = 100;

  // Temperature penalty
  if (latest.temp > 8) {
    score -= (latest.temp - 8) * 4;
  }

  // YOLO necrosis penalty
  const necrosisDetected = detections.some(
    d => d.label === "necrosis"
  );

  if (necrosisDetected) {
    score -= 25;
  }

  return Math.max(0, Math.round(score));
}

/* -------------------------------
   Remaining Viable Time
-------------------------------- */
function computeRemainingTime(data) {
  const BASELINE_MINUTES = 24 * 60;
  const elapsedMinutes = data.length * 0.5;

  let penalty = 0;
  data.forEach(d => {
    if (d.temp > 8) penalty += 2;
  });

  const remaining = BASELINE_MINUTES - elapsedMinutes - penalty;
  if (remaining <= 0) return "Expired";

  const hrs = Math.floor(remaining / 60);
  const mins = Math.floor(remaining % 60);
  return `${hrs}h ${mins}m`;
}

/* -------------------------------
   Temperature Trend
-------------------------------- */
function computeTrend(data) {
  if (data.length < 4) return "STABLE";

  const last = data.slice(-4).map(d => d.temp);
  const diff = last[3] - last[0];

  if (diff > 0.4) return "RISING";
  if (diff < -0.4) return "COOLING";
  return "STABLE";
}

export default function App() {
  const [stage, setStage] = useState("intro");
  const [detections, setDetections] = useState([]);

  const sensorData = useFakeSensor();

  const kvi = computeKVI(sensorData, detections);
  const remainingTime = computeRemainingTime(sensorData);
  const trend = computeTrend(sensorData);

  const status =
    kvi >= 75 ? "STABLE" :
    kvi >= 50 ? "AT RISK" :
    "HIGH RISK";

  return (
    <div className="app-bg">
      <div style={{ maxWidth: 900, margin: "0 auto" }}>

        {/* INTRO */}
        {stage === "intro" && (
          <HomeIntro onEnter={() => setStage("capture")} />
        )}

        {/* LIVE YOLO SCAN */}
        {stage === "capture" && (
          <LiveScanView
            onConfirm={() => setStage("monitor")}
            onDetections={setDetections}
          />
        )}

        {/* MONITORING DASHBOARD */}
        {stage === "monitor" && (
          <>
            <TrafficLight status={status} />

            <div className="stat-grid">
              <StatCard title="Kidney Viability Index" value={kvi} />
              <StatCard title="Remaining Viable Time" value={remainingTime} />
              <StatCard title="Temperature Trend" value={trend} />
            </div>

            <AlertBanner status={status} />

            <TempChart data={sensorData} />

            <SummaryView
              status={status}
              kvi={kvi}
              trend={trend}
              remaining={remainingTime}
              detections={detections}
            />
          </>
        )}

      </div>
    </div>
  );
}
