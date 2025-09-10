import React, { useMemo, useState } from "react";
import NavBar from "./components/NavBar";
import StatsCards from "./components/StatsCards";
import SubjectProgress from "./components/SubjectProgress";
import WeeklyChart from "./components/WeeklyChart";
import Heatmap from "./components/Heatmap";
import Goals from "./components/Goals";
import Companies from "./components/Companies";
import Schedule from "./components/Schedule";
import Notes from "./components/Notes";
import Achievements from "./components/Achievements";
import Settings from "./components/Settings";
import { save, load, reset } from "./utils/storage";
import { subjects as SUBJECTS, weeklySolved as WEEKLY, companies as COMPANIES, schedule as SCHEDULE, notes as NOTES, achievements as ACH } from "./data/initialData";

function usePersistedState(key, initial) {
  const [state, setState] = useState(() => load(key, initial));
  const set = (val) => { setState(val); save(key, val); };
  return [state, set];
}

export default function App() {
  const [theme, setTheme] = usePersistedState("theme", "light");
  const [progress, setProgress] = usePersistedState("progress", { DSA: 120, Aptitude: 40, DBMS: 20, OS: 15, CN: 10 });
  const [weekly, setWeekly] = usePersistedState("weekly", WEEKLY);
  const [goals, setGoals] = usePersistedState("goals", [
    { id: 1, text: "Finish 50 DP problems", due: "2025-09-30", done: false },
    { id: 2, text: "Revise DBMS & OS", due: "2025-09-18", done: true },
  ]);
  const [companies, setCompanies] = usePersistedState("companies", COMPANIES);
  const [schedule, setSchedule] = usePersistedState("schedule", SCHEDULE);
  const [notes, setNotes] = usePersistedState("notes", NOTES);
  const [achievements, setAchievements] = usePersistedState("achievements", ACH);
  const [current, setCurrent] = usePersistedState("currentPage", "Dashboard");

  const totals = useMemo(() => SUBJECTS.reduce((sum, s) => sum + s.total, 0), []);
  const solved = useMemo(() => SUBJECTS.reduce((sum, s) => sum + (progress[s.key] || 0), 0), [progress]);
  const contestsTaken = 8;

  // Fake daily practice for heatmap
  const today = new Date();
  const days = Array.from({ length: 7 * 16 }, (_, i) => {
    const d = new Date();
    d.setDate(today.getDate() - (7 * 16 - 1 - i));
    const key = d.toISOString().slice(0,10);
    const count = (d.getDay() % 3 === 0) ? (1 + (d.getDate() % 4)) : (d.getDate() % 2);
    return { date: key, count };
  });

  const onAddGoal = (g) => setGoals([...goals, { id: Date.now(), ...g, done: false }]);
  const onToggleGoal = (id) => setGoals(goals.map(x => x.id === id ? { ...x, done: !x.done } : x));
  const onRemoveGoal = (id) => setGoals(goals.filter(x => x.id !== id));

  const onUpsertCompany = (c) => {
    setCompanies((prev) => {
      const idx = prev.findIndex(x => x.id === c.id);
      if (idx >= 0) {
        const copy = [...prev]; copy[idx] = c; return copy;
      }
      return [...prev, c];
    });
  };
  const onRemoveCompany = (id) => setCompanies(companies.filter(x => x.id !== id));

  const onAddSchedule = (it) => setSchedule([...schedule, { id: Date.now(), ...it } ]);
  const onRemoveSchedule = (id) => setSchedule(schedule.filter(x => x.id !== id));

  const onSaveNote = (n) => {
    setNotes((prev) => {
      const idx = prev.findIndex(x => x.id === n.id);
      if (idx >= 0) { const copy = [...prev]; copy[idx] = n; return copy; }
      return [...prev, n];
    });
  };
  const onRemoveNote = (id) => setNotes(notes.filter(x => x.id !== id));

  const onResetAll = () => { reset(); window.location.reload(); };
  const onFakeProgress = () => {
    const next = { ...progress };
    for (const s of SUBJECTS) {
      next[s.key] = Math.min(s.total, (next[s.key] || 0) + Math.floor(Math.random() * 10));
    }
    setProgress(next);
    setWeekly(weekly.map(w => ({ ...w, solved: w.solved + Math.floor(Math.random() * 5) })));
  };

  const Layout = ({ children }) => (
    <div className={theme === "dark" ? "bg-gray-950 text-gray-100 min-h-screen" : "bg-gray-100 text-gray-900 min-h-screen"}>
      <NavBar current={current} onNavigate={setCurrent} theme={theme} onToggleTheme={() => setTheme(theme === "dark" ? "light" : "dark")} />
      <div className="max-w-6xl mx-auto p-4 space-y-4">
        {children}
      </div>
    </div>
  );

  if (current === "Dashboard") {
    return (
      <Layout>
        <StatsCards totals={totals} solved={solved} contests={contestsTaken} />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <SubjectProgress subjects={SUBJECTS} progress={progress} />
          <WeeklyChart data={weekly} />
        </div>
        <Heatmap days={days} />
      </Layout>
    );
  }

  if (current === "Goals") {
    return (
      <Layout>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <SubjectProgress subjects={SUBJECTS} progress={progress} />
          <div className="bg-white rounded-2xl shadow p-4">
            <h2 className="text-lg font-semibold mb-3">Update Progress</h2>
            <div className="space-y-2">
              {SUBJECTS.map((s) => (
                <div key={s.key} className="flex items-center gap-3">
                  <div className="w-24">{s.key}</div>
                  <input type="number" className="border rounded-lg px-3 py-1 w-32" value={progress[s.key] || 0} onChange={(e)=>setProgress({...progress, [s.key]: Number(e.target.value)})} />
                  <div className="text-sm text-gray-500">/ {s.total}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <Goals goals={goals} onAdd={onAddGoal} onToggle={onToggleGoal} onRemove={onRemoveGoal} />
      </Layout>
    );
  }

  if (current === "Companies") {
    return (
      <Layout>
        <Companies list={companies} onUpsert={onUpsertCompany} onRemove={onRemoveCompany} />
      </Layout>
    );
  }

  if (current === "Schedule") {
    return (
      <Layout>
        <Schedule items={schedule} onAdd={onAddSchedule} onRemove={onRemoveSchedule} />
      </Layout>
    );
  }

  if (current === "Notes") {
    return (
      <Layout>
        <Notes items={notes} onSave={onSaveNote} onRemove={onRemoveNote} />
      </Layout>
    );
  }

  if (current === "Achievements") {
    return (
      <Layout>
        <Achievements list={achievements} />
      </Layout>
    );
  }

  if (current === "Settings") {
    return (
      <Layout>
        <Settings theme={theme} onReset={onResetAll} onFakeProgress={onFakeProgress} />
      </Layout>
    );
  }

  return <Layout>Unknown page</Layout>;
}
