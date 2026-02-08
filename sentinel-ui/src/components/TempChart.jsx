import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  ReferenceArea,
} from "recharts";

export default function TempChart({ data }) {
  return (
    <div className="panel">
      <h2>Transport Environment Temperature (°C)</h2>

      <div style={{ display: "flex", justifyContent: "center" }}>
        <LineChart width={1100} height={260} data={data}>
          {/* ⏱ last 10 minutes */}
          <XAxis
            dataKey="t"
            domain={([min, max]) => [Math.max(0, max - 10), max]}
            tickFormatter={(v) => `${v.toFixed(1)} min`}
            allowDataOverflow
          />

          <YAxis domain={[0, 40]} />

          <ReferenceArea y1={0} y2={8} fill="#22c55e" fillOpacity={0.08} />
          <ReferenceArea y1={8} y2={40} fill="#ef4444" fillOpacity={0.04} />

          <Line
            type="monotone"
            dataKey="temp"
            stroke="#22c55e"
            strokeWidth={3}
            dot={false}
          />
        </LineChart>
      </div>
    </div>
  );
}
