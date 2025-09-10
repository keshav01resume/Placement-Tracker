import React, { useState } from "react";

export default function Schedule({ items, onAdd, onRemove }) {
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [notes, setNotes] = useState("");

  const add = () => {
    if (!title.trim() || !date) return;
    onAdd({ title, date, notes });
    setTitle(""); setDate(""); setNotes("");
  };

  return (
    <div className="bg-white rounded-2xl shadow p-4">
      <h2 className="text-lg font-semibold mb-3">Interview Schedule</h2>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-2 mb-3">
        <input className="border rounded-lg px-3 py-2" placeholder="Event title" value={title} onChange={e=>setTitle(e.target.value)} />
        <input className="border rounded-lg px-3 py-2" type="date" value={date} onChange={e=>setDate(e.target.value)} />
        <input className="border rounded-lg px-3 py-2 md:col-span-2" placeholder="Notes" value={notes} onChange={e=>setNotes(e.target.value)} />
        <button onClick={add} className="md:col-span-4 px-3 py-2 rounded-lg bg-blue-600 text-white">Add</button>
      </div>
      <ul className="space-y-2">
        {items.map((it) => (
          <li key={it.id} className="border rounded-xl p-3 flex items-center justify-between">
            <div>
              <div className="font-semibold">{it.title}</div>
              <div className="text-sm text-gray-600">{it.date}</div>
              {it.notes && <div className="text-xs text-gray-500">{it.notes}</div>}
            </div>
            <button onClick={()=>onRemove(it.id)} className="px-2 py-1 border rounded-lg text-red-600">Remove</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
