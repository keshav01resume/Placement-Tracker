import React from "react";

export default function NavBar({ current, onNavigate, theme, onToggleTheme }) {
  const items = [
    "Dashboard",
    "Goals",
    "Companies",
    "Schedule",
    "Notes",
    "Achievements",
    "Settings"
  ];

  return (
    <div className={`flex items-center justify-between px-4 py-3 ${theme === "dark" ? "bg-gray-900 text-white" : "bg-white text-gray-900"} shadow`}>
      <div className="font-bold text-xl">Placement Tracker Pro</div>
      <div className="flex gap-3 items-center">
        {items.map((item) => (
          <button
            key={item}
            onClick={() => onNavigate(item)}
            className={`px-3 py-1 rounded-xl text-sm ${current === item ? (theme === "dark" ? "bg-gray-800" : "bg-gray-200") : ""}`}
          >
            {item}
          </button>
        ))}
        <button
          onClick={onToggleTheme}
          className="ml-2 px-3 py-1 rounded-xl border"
        >
          {theme === "dark" ? "Light" : "Dark"}
        </button>
      </div>
    </div>
  );
}
