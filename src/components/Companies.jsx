import React, { useMemo, useState } from "react";

const statuses = ["Wishlist","Applied","Online Assessment","Interview Scheduled","Offer","Rejected"];

export default function Companies({ list, onUpsert, onRemove }) {
  const [q, setQ] = useState("");
  const [form, setForm] = useState({ name: "", role: "", status: statuses[0] });

  const filtered = useMemo(() => {
    const s = q.toLowerCase();
    return list.filter(c => c.name.toLowerCase().includes(s) || c.role.toLowerCase().includes(s) || c.status.toLowerCase().includes(s));
  }, [q, list]);

  const submit = () => {
    if (!form.name.trim()) return;
    onUpsert({ ...form, id: form.id || Date.now() });
    setForm({ name: "", role: "", status: statuses[0] });
  };

  return (
    <div className="bg-white rounded-2xl shadow p-4">
      <h2 className="text-lg font-semibold mb-3">Target Companies</h2>
      <div className="flex gap-2 mb-3">
        <input value={q} onChange={(e)=>setQ(e.target.value)} placeholder="Search company / role / status" className="border rounded-lg px-3 py-2 w-full" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-3">
        <input className="border rounded-lg px-3 py-2" placeholder="Company Name" value={form.name} onChange={(e)=>setForm({...form, name:e.target.value})} />
        <input className="border rounded-lg px-3 py-2" placeholder="Role" value={form.role} onChange={(e)=>setForm({...form, role:e.target.value})} />
        <select className="border rounded-lg px-3 py-2" value={form.status} onChange={(e)=>setForm({...form, status:e.target.value})}>
          {statuses.map(s => <option key={s}>{s}</option>)}
        </select>
        <button onClick={submit} className="md:col-span-3 px-3 py-2 rounded-lg bg-blue-600 text-white">Add / Update</button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {filtered.map((c) => (
          <div key={c.id} className="border rounded-xl p-3">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-semibold">{c.name}</div>
                <div className="text-sm text-gray-600">{c.role}</div>
              </div>
              <span className="px-2 py-1 rounded-lg text-xs border">{c.status}</span>
            </div>
            <div className="flex gap-2 mt-3">
              <button onClick={()=>onUpsert(c)} className="px-2 py-1 border rounded-lg">Edit</button>
              <button onClick={()=>onRemove(c.id)} className="px-2 py-1 border rounded-lg text-red-600">Remove</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
