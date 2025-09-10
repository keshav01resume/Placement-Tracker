import React from "react";

export default function Achievements({ list }) {
  return (
    <div className="bg-white rounded-2xl shadow p-4">
      <h2 className="text-lg font-semibold mb-3">Achievements</h2>
      <ul className="space-y-2">
        {list.map((a) => (
          <li key={a.id} className="border rounded-xl p-3 flex items-center justify-between">
            <div>{a.label}</div>
            <div className="text-sm text-gray-600">{a.date}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}
