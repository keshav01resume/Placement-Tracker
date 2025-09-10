import React from "react";

// Minimal calendar heatmap style without external deps
export default function Heatmap({ days }) {
  // days: array of { date: 'YYYY-MM-DD', count: number }
  const byDate = new Map(days.map(d => [d.date, d.count]));
  const today = new Date();
  const totalDays = 7 * 16; // ~16 weeks
  const cells = [];

  for (let i = 0; i < totalDays; i++) {
    const dt = new Date();
    dt.setDate(today.getDate() - (totalDays - 1 - i));
    const key = dt.toISOString().slice(0, 10);
    const count = byDate.get(key) || 0;

    // Determine intensity class
    let intensity = "bg-gray-200";
    if (count >= 1) intensity = "bg-green-200";
    if (count >= 2) intensity = "bg-green-300";
    if (count >= 4) intensity = "bg-green-400";
    if (count >= 6) intensity = "bg-green-500";

    cells.push(
      <div
        key={key}
        className={`w-4 h-4 ${intensity} rounded-sm`}
        title={`${key}: ${count}`}
      />
    );
  }

  return (
    <div className="bg-gray-300 rounded-2xl shadow p-4">
      <h2 className="text-lg text-black font-semibold mb-3">Streak Heatmap</h2>
      <div
        className="grid gap-1"
        style={{ gridTemplateColumns: `repeat(16, minmax(0, 1fr))` }}
      >
        {cells}
      </div>
      <div className="text-xs text-gray-500 mt-2">
        Shows last ~16 weeks of daily practice.
      </div>
    </div>
  );
}
