// Dashboard: the private page where the user manages study tasks
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
  const { user, logout } = useAuth(); // logged-in user + logout function
  const navigate = useNavigate();

  // Each user gets their own storage key, so accounts don't share tasks
  const storageKey = `tasks-${user.uid}`;

  // ---------- STATE ----------
  // Tasks start from localStorage (lazy initial value runs only once)
  const [tasks, setTasks] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(storageKey)) || [];
    } catch {
      return []; // corrupted data -> start empty
    }
  });
  const [text, setText] = useState(""); // controlled input for the new task
  const [error, setError] = useState(""); // validation message

  // ---------- SAVE ----------
  // Save tasks to localStorage every time they change
  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(tasks));
  }, [tasks, storageKey]);

  // ---------- ADD TASK (with validation) ----------
  const addTask = (e) => {
    e.preventDefault();
    if (!text.trim()) return setError("Write a task before adding it.");
    if (text.trim().length > 80) return setError("Keep it under 80 characters.");

    // Put the new task at the top of the list
    setTasks([{ id: Date.now(), text: text.trim(), done: false }, ...tasks]);
    setText(""); // clear the input
    setError(""); // clear old error
  };

  // ---------- TOGGLE DONE / DELETE ----------
  const toggle = (id) =>
    setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  const remove = (id) => setTasks(tasks.filter((t) => t.id !== id));

  // ---------- LOGOUT ----------
  const handleLogout = async () => {
    await logout(); // Firebase signOut
    navigate("/login");
  };

  const doneCount = tasks.filter((t) => t.done).length; // for the progress text

  // ---------- UI ----------
  return (
    <div className="min-h-screen bg-stone-100">
      {/* Header: app name, user email, logout button */}
      <header className="bg-white border-b border-stone-200">
        <div className="max-w-xl mx-auto flex items-center justify-between px-4 py-3">
          <div>
            <h1 className="font-semibold text-stone-900">Study Planner</h1>
            <p className="text-xs text-stone-500">{user.email}</p>
          </div>
          <button
            onClick={handleLogout}
            className="text-sm rounded-md border border-stone-300 px-3 py-1.5 hover:bg-stone-50"
          >
            Log out
          </button>
        </div>
      </header>

      <main className="max-w-xl mx-auto px-4 py-6">
        {/* Add-task form (controlled input) */}
        <form onSubmit={addTask} className="flex gap-2">
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="e.g. Revise discrete math chapter 3"
            className="flex-1 rounded-md border border-stone-300 bg-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-700"
          />
          <button className="rounded-md bg-emerald-800 hover:bg-emerald-900 text-white px-4 font-medium">
            Add task
          </button>
        </form>
        {error && <p className="text-sm text-red-700 mt-2">{error}</p>}

        {/* Progress text, or an empty-state message */}
        <p className="text-sm text-stone-600 mt-6 mb-2">
          {tasks.length
            ? `${doneCount} of ${tasks.length} done`
            : "No tasks yet. Add your first one above."}
        </p>

        {/* Task list: each item has a checkbox, text, and delete button */}
        <ul className="space-y-2">
          {tasks.map((t) => (
            <li
              key={t.id}
              className="flex items-center gap-3 bg-white border border-stone-200 rounded-md px-3 py-2"
            >
              <input
                type="checkbox"
                checked={t.done}
                onChange={() => toggle(t.id)}
                className="size-4 accent-emerald-800"
              />
              {/* Completed tasks get a strike-through */}
              <span className={`flex-1 ${t.done ? "line-through text-stone-400" : "text-stone-900"}`}>
                {t.text}
              </span>
              <button
                onClick={() => remove(t.id)}
                className="text-sm text-red-700 hover:underline"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
