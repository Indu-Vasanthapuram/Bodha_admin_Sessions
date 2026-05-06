import React, { useState } from "react";
import SessionForm from "./components/SessionForm";
import SessionList from "./components/SessionList";
import "./App.css";

const technologies = ["All", "Java", "Python", "SQL", "HTML", "JS"];

function App() {
  const [sessions, setSessions] = useState([]);
  const [filter, setFilter] = useState("All");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSession, setEditingSession] = useState(null);

  const filteredSessions =
    filter === "All"
      ? sessions
      : sessions.filter((s) => s.technology === filter);

  const handleSave = (session) => {
    if (editingSession) {
      setSessions(
        sessions.map((s) => (s.id === session.id ? session : s))
      );
    } else {
      setSessions([...sessions, { ...session, id: Date.now() }]);
    }
    setIsModalOpen(false);
    setEditingSession(null);
  };

  const handleEdit = (session) => {
    setEditingSession(session);
    setIsModalOpen(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this session?")) {
      setSessions(sessions.filter((s) => s.id !== id));
    }
  };

  return (
    <div className="app">
      <h1>Manage Recorded Sessions</h1>

      <div className="top-bar">
        <div className="filters">
  <span>Filter:</span>
  {technologies.map((tech) => (
    <button
      key={tech}
      className={filter === tech ? "active" : ""}
      onClick={() => setFilter(tech)}
    >
      {tech}
    </button>
  ))}
</div>

        <button className="add-btn" onClick={() => setIsModalOpen(true)}>
          + Add Session
        </button>
      </div>

      <p className="counter">
        Showing {filteredSessions.length} / {sessions.length} sessions
      </p>

      <SessionList
        sessions={filteredSessions}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      {isModalOpen && (
        <SessionForm
          onClose={() => {
            setIsModalOpen(false);
            setEditingSession(null);
          }}
          onSave={handleSave}
          editingSession={editingSession}
        />
      )}
    </div>
  );
}

export default App;