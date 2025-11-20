import "./App.css";
import React, { useEffect, useState } from "react";
import AddTask from "./components/addTask/AddTask";
import ListTask from "./components/listTask/ListTask";
import "./index.css"; // ensure styles from your theme are loaded

const STORAGE_KEY = "todo.tasks.v1";


export default function App() {
  // Chargement initial des tâches depuis le localStorage
  const [tasks, setTasks] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });
  // États pour le filtre et les notifications
  const [filter, setFilter] = useState("all"); // 'all' | 'pending' | 'done'
  const [notice, setNotice] = useState("");
// Sauvegarde des tâches dans le localStorage à chaque modification
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch {}
  }, [tasks]);
  // Gestion des actions sur les tâches

  const addTask = (t) => {
    setTasks((prev) => [t, ...prev]);
    flash("Task added");
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((x) => x.id !== id));
    flash("Task deleted");
  };
  // Mise à jour robuste du statut `isDone`/`done`
  const toggleTask = (id) => {
    setTasks((prev) => prev.map((p) => (p.id === id ? { ...p, done: !p.done, isDone: !p?.isDone } : p)));
    flash("Task updated");
  };
  // Mise à jour de la description d'une tâche
  const editTask = (id, newDescription) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, description: newDescription } : t))
    flash("Task edited");
  };
// Notification temporaire
  const flash = (msg) => {
    setNotice(msg);
    setTimeout(() => setNotice(""), 1400);
  };

  // Filtrage robuste : accepte `done` ou `isDone`
  const filterTasks = (tasksList, currentFilter) => {
    const isDone = (t) => (typeof t.done !== "undefined" ? t.done : t.isDone);
    switch (currentFilter) {
      case "done":
        return tasksList.filter((t) => isDone(t));
      case "pending":
        return tasksList.filter((t) => !isDone(t));
      case "all":
      default:
        return tasksList;
    }
  };
// Tâches visibles selon le filtre
  const visible = filterTasks(tasks, filter);

  return (
    <main className="app">
      <header className="header">
        <div>
          <h1 className="title">Mes Tâches</h1>
          <p className="subtitle">Ajoutez, filtrez et modifiez vos tâches simplement</p>
        </div>

        <div>
          <div style={{ display: "flex", gap: 8 }}>
            <button type="button" className={`filter-btn ${filter === "all" ? "active" : ""}`} onClick={() => setFilter("all")}>
              All
            </button>
            <button type="button" className={`filter-btn ${filter === "pending" ? "active" : ""}`} onClick={() => setFilter("pending")}>
              Pending
            </button>
            <button type="button" className={`filter-btn ${filter === "done" ? "active" : ""}`} onClick={() => setFilter("done")}>
              Done
            </button>
          </div>
        </div>
      </header>
       Ajout d'une nouvelle tâche
      <AddTask onAdd={addTask} />

      <ListTask tasks={tasks} filter={filter} onToggle={toggleTask} onEdit={editTask} onDelete={deleteTask} />

      <footer style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 8 }}>
        <small style={{ color: "#7b8794" }}>Responsive • Modern • Minimal</small>
        <div style={{ color: "#ff6fa3", fontWeight: 700 }}>{notice}</div>
      </footer>
    </main>
  );
}
