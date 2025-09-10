import React from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

const COLORS = ["#0ea5e9","#22c55e","#f59e0b","#ef4444","#8b5cf6"];

export default function SubjectProgress({ subjects, progress }) {
  const data = subjects.map((s) => ({
    name: s.key,
    value: Math.round(((progress[s.key] || 0) / s.total) * 100),
  }));

  return (
    <div className="bg-gray-300 rounded-2xl shadow p-4">
      <h2 className="text-lg text-black font-semibold mb-3">Subject-wise Completion %</h2>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="name" outerRadius={120} label>
            {data.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-2 mt-4">
        {subjects.map((s) => (
          <div key={s.key} className="text-sm text-black border rounded-lg p-2 flex items-center justify-between">
            <span>{s.key}</span>
            <span className="text-black font-semibold">{progress[s.key] || 0}/{s.total}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
