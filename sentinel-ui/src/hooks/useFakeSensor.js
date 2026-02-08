import { useEffect, useState } from "react";

export function useFakeSensor() {
  const [data, setData] = useState([
    { temp: 6.5, shock: 0, t: 0 }
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setData(prev => {
        const last = prev[prev.length - 1];

        const drift = Math.random() * 0.4 - 0.05;
        const nextTemp = last.temp + drift;

        const shock = Math.random() > 0.96 ? 1 : 0;

        const updated = [
          ...prev,
          {
            temp: Number(nextTemp.toFixed(2)),
            shock,
            t: last.t + 0.5 / 60, // ⏱ elapsed seconds
          },
        ];

        return updated.slice(-30);
      });
    }, 500);

    return () => clearInterval(interval);
  }, []);

  return data;
}
