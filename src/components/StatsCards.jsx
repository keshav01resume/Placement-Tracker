import React from "react";

export default function StatsCards({ totals, solved, contests }) {
  const items = [
    { label: "Total Targets", value: totals },
    { label: "Solved So Far", value: solved },
    { label: "Contests Taken", value: contests },
  ];
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {items.map((it) => (
        <div key={it.label} className="bg-gray-300 rounded-2xl shadow p-4">
          <div className="text-sm text-black">{it.label}</div>
          <div className="text-2xl text-black font-semibold">{it.value}</div>
        </div>
      ))}
    </div>
  );
}
