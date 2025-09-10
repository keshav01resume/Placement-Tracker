import React, { useState } from "react";

export default function Goals({ goals, onAdd, onToggle, onRemove }) {
  const [text, setText] = useState("");
  const [due, setDue] = useState("");

  const add = () => {
    if (!text.trim()) return;
    onAdd({ text, due });
    setText(""); setDue("");
  };

  return (
    <div className="bg-white rounded-2xl shadow p-4">
      <h2 className="text-lg font-semibold mb-3">Goals</h2>
      <div className="flex gap-2 mb-3">
        <input value={text} onChange={(e)=>setText(e.target.value)} placeholder="e.g., Finish 50 DP problems" className="border rounded-lg px-3 py-2 flex-1" />
        <input value={due} onChange={(e)=>setDue(e.target.value)} type="date" className="border rounded-lg px-3 py-2" />
        <button onClick={add} className="px-3 py-2 rounded-lg bg-blue-600 text-white">Add</button>
      </div>
      <ul className="space-y-2">
        {goals.map((g) => (
          <li key={g.id} className="border rounded-xl p-3 flex items-center justify-between">
            <div>
              <div className={`font-medium ${g.done ? "line-through text-gray-400" : ""}`}>{g.text}</div>
              {g.due && <div className="text-xs text-gray-500">Due: {g.due}</div>}
            </div>
            <div className="flex gap-2">
              <button onClick={()=>onToggle(g.id)} className="px-2 py-1 border rounded-lg">{g.done ? "Undo" : "Done"}</button>
              <button onClick={()=>onRemove(g.id)} className="px-2 py-1 border rounded-lg text-red-600">Remove</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
