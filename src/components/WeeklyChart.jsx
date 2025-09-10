import React from "react";
import { LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

export default function WeeklyChart({ data }) {
  return (
    <div className="bg-gray-300 rounded-2xl shadow p-4">
      <h2 className="text-lg text-black font-semibold mb-3">Weekly Problem Solving</h2>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="week" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="solved" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
