import { useState, useEffect } from "react";
import api from "../api/axios";
import "../styles.css";

const priorityConfig = {
  Basse: { color: "#4ade80", bg: "#0a2a1a" },
  Moyenne: { color: "#fb923c", bg: "#2a1a0a" },
  Haute: { color: "#f87171", bg: "#2a0a0a" },
};

export default function NoteForm({
  fetchNotes,
  editingNote,
  setEditingNote,
  onClose,
}) {
  const [form, setForm] = useState({
    title: "",
    content: "",
    priority: "Basse",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (editingNote) {
      setForm({
        title: editingNote.title,
        content: editingNote.content || "",
        priority: editingNote.priority,
      });
    } else {
      setForm({ title: "", content: "", priority: "Basse" });
    }
    setError("");
    setSuccess("");
  }, [editingNote]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);
    try {
      if (editingNote) {
        await api.put(`/notes/${editingNote.id}`, form);
        setSuccess("Note updated!");
        setEditingNote(null);
      } else {
        await api.post("/notes", form);
        setSuccess("Note created!");
        setForm({ title: "", content: "", priority: "Basse" });
      }
      fetchNotes();
      setTimeout(() => {
        setSuccess("");
        if (!editingNote) onClose?.();
      }, 1000);
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setEditingNote(null);
    setForm({ title: "", content: "", priority: "Basse" });
    setError("");
    setSuccess("");
    onClose?.();
  };

  return (
    <div className="note-form-wrapper">
      <div className="note-form-header">
        <h2 className="note-form-title">
          {editingNote ? "Edit note" : "New note"}
        </h2>
        <button className="note-form-close" onClick={handleCancel}>
          ✕
        </button>
      </div>

      {error && <div className="note-form-error">{error}</div>}
      {success && <div className="success-box">{success}</div>}

      <form onSubmit={handleSubmit} className="note-form-fields">
        <input
          type="text"
          name="title"
          value={form.title}
          onChange={handleChange}
          maxLength={100}
          required
          placeholder="title"
          className="note-title-input"
        />

        <textarea
          name="content"
          value={form.content}
          onChange={handleChange}
          rows={4}
          placeholder="Write your note here... (optional)"
          className="note-textarea"
        />

        <div className="note-form-bottom">
          {/* Priority selector */}
          <div className="priority-row">
            {["Basse", "Moyenne", "Haute"].map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setForm({ ...form, priority: p })}
                className="priority-btn"
                style={{
                  background:
                    form.priority === p ? priorityConfig[p].bg : "transparent",
                  color:
                    form.priority === p ? priorityConfig[p].color : "#4a4a5a",
                  border: `1px solid ${form.priority === p ? priorityConfig[p].color + "40" : "#2d2d3a"}`,
                }}
              >
                <span
                  className="priority-dot"
                  style={{ background: priorityConfig[p].color }}
                ></span>
                {p}
              </button>
            ))}
          </div>

          <button type="submit" disabled={loading} className="note-submit-btn">
            {loading ? "Saving..." : editingNote ? "Update" : "Save note"}
          </button>
        </div>
      </form>
    </div>
  );
}
