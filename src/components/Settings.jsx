import React from "react";

export default function Settings({ theme, onReset, onFakeProgress }) {
  return (
    <div className="bg-white rounded-2xl shadow p-4">
      <h2 className="text-lg font-semibold mb-3">Settings</h2>
      <div className="space-y-3">
        <div>Theme: <span className="font-semibold">{theme}</span></div>
        <button onClick={onFakeProgress} className="px-3 py-2 rounded-lg border">Generate Fake Practice (demo)</button>
        <button onClick={onReset} className="px-3 py-2 rounded-lg border text-red-600">Reset All Data</button>
      </div>
    </div>
  );
}
