import React, { useState } from "react";

export default function Notes({ items, onSave, onRemove }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const add = () => {
    if (!title.trim()) return;
    onSave({ id: Date.now(), title, content });
    setTitle(""); setContent("");
  };

  return (
    <div className="bg-white rounded-2xl shadow p-4">
      <h2 className="text-lg font-semibold mb-3">Quick Notes</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-2 mb-3">
        <input className="border rounded-lg px-3 py-2" placeholder="Title" value={title} onChange={(e)=>setTitle(e.target.value)} />
        <input className="border rounded-lg px-3 py-2 md:col-span-2" placeholder="Content" value={content} onChange={(e)=>setContent(e.target.value)} />
        <button onClick={add} className="md:col-span-3 px-3 py-2 rounded-lg bg-blue-600 text-white">Add</button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {items.map((n) => (
          <div key={n.id} className="border rounded-xl p-3">
            <div className="font-semibold">{n.title}</div>
            <div className="text-sm text-gray-600 whitespace-pre-wrap">{n.content}</div>
            <div className="flex gap-2 mt-2">
              <button onClick={()=>onSave(n)} className="px-2 py-1 border rounded-lg">Edit</button>
              <button onClick={()=>onRemove(n.id)} className="px-2 py-1 border rounded-lg text-red-600">Remove</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
