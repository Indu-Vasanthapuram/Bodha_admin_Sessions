import React from "react";

function SessionList({ sessions, onEdit, onDelete }) {
  if (!sessions || sessions.length === 0) {
    return (
      <div className="empty">
        <h3>No sessions found</h3>
        <p>Add a new session to get started</p>
      </div>
    );
  }

  return (
    <div className="grid">
      {sessions.map((s) => (
        <div key={s.id} className="card">

          <div className="card-actions">
            <button className="icon-btn edit" onClick={() => onEdit(s)}>
              <svg width="18" height="18" viewBox="0 0 24 24">
                <path
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"
                />
              </svg>
            </button>

            <button className="icon-btn delete" onClick={() => onDelete(s.id)}>
              <svg width="18" height="18" viewBox="0 0 24 24">
                <path
                  fill="currentColor"
                  d="M7 4a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2h4a1 1 0 1 1 0 2h-1.069l-.867 12.142A2 2 0 0 1 17.069 22H6.93a2 2 0 0 1-1.995-1.858L4.07 8H3a1 1 0 0 1 0-2h4zm2 2h6V4H9zM6.074 8l.857 12H17.07l.857-12z"
                />
              </svg>
            </button>
          </div>

          <span className="badge">{s.technology}</span>

          <h3>{s.title}</h3>
          <p>{s.topic}</p>

          <div className="meta">
            <span>📅 {s.date}</span>
            <span>⏱ {s.duration}</span>
          </div>

          <div className="link">
            {s.videoType === "url" ? (
              <a href={s.video} target="_blank" rel="noreferrer">
                🔗 {s.video}
              </a>
            ) : (
              <video width="100%" controls>
                <source src={URL.createObjectURL(s.videoFile)} />
              </video>
            )}
          </div>

        </div>
      ))}
    </div>
  );
}

export default SessionList;