import { useState } from "react";
import api from "../api/axios";
import "../styles.css";

const priorityConfig = {
  Basse: { color: "#4ade80", bg: "#0a2a1a", label: "Low" },
  Moyenne: { color: "#fb923c", bg: "#2a1a0a", label: "Medium" },
  Haute: { color: "#f87171", bg: "#2a0a0a", label: "High" },
};

export default function NoteItem({ note, fetchNotes, setEditingNote }) {
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async () => {
    if (!window.confirm("Delete this note?")) return;
    setDeleting(true);
    try {
      await api.delete(`/notes/${note.id}`);
      fetchNotes();
    } catch {
      setDeleting(false);
    }
  };

  const formattedDate = new Date(note.created_at).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  const p = priorityConfig[note.priority] || priorityConfig.Basse;

  return (
    <div
      className={`note-card${deleting ? " note-card--deleting" : ""}`}
      style={{ borderLeft: `3px solid ${p.color}40` }}
    >
      {/* Top row */}
      <div className="note-top-row">
        <div className="note-meta">
          <span
            className="priority-badge"
            style={{ color: p.color, background: p.bg }}
          >
            <span
              className="priority-dot"
              style={{ background: p.color }}
            ></span>
            {note.priority}
          </span>
          <span className="note-date">{formattedDate}</span>
        </div>

        <div className="note-actions">
          <button
            className="note-edit-btn"
            onClick={() => setEditingNote(note)}
            title="Edit"
          >
            ✎
          </button>
          <button
            className="note-delete-btn"
            onClick={handleDelete}
            title="Delete"
          >
            ✕
          </button>
        </div>
      </div>

      {/* Content */}
      <h3 className="note-title">{note.title}</h3>
      {note.content && <p className="note-content">{note.content}</p>}
    </div>
  );
}
