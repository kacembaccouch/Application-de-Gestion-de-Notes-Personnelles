import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import NoteForm from "../components/NoteForm";
import NoteList from "../components/NoteList";
import "../styles.css";

const priorityDotClass = {
  All: "filter-dot filter-dot--all",
  Haute: "filter-dot filter-dot--haute",
  Moyenne: "filter-dot filter-dot--moyenne",
  Basse: "filter-dot filter-dot--basse",
};

export default function Notes() {
  const navigate = useNavigate();
  const [notes, setNotes] = useState([]);
  const [editingNote, setEditingNote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  const [filterPriority, setFilterPriority] = useState("All");

  const fetchNotes = async () => {
    try {
      const res = await api.get("/notes");
      setNotes(res.data);
    } catch {
      localStorage.removeItem("token");
      navigate("/login");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const handleLogout = async () => {
    try {
      await api.post("/logout");
    } finally {
      localStorage.removeItem("token");
      navigate("/login");
    }
  };

  const handleEditingNote = (note) => {
    setEditingNote(note);
    setShowForm(true);
  };

  const handleNewNote = () => {
    setEditingNote(null);
    setShowForm(true);
  };

  const handleFormClose = () => {
    setEditingNote(null);
    setShowForm(false);
  };

  const filtered = notes.filter((n) => {
    const matchSearch =
      n.title.toLowerCase().includes(search.toLowerCase()) ||
      (n.content || "").toLowerCase().includes(search.toLowerCase());
    const matchPriority =
      filterPriority === "All" || n.priority === filterPriority;
    return matchSearch && matchPriority;
  });

  const counts = {
    All: notes.length,
    Haute: notes.filter((n) => n.priority === "Haute").length,
    Moyenne: notes.filter((n) => n.priority === "Moyenne").length,
    Basse: notes.filter((n) => n.priority === "Basse").length,
  };

  return (
    <div className="notes-page">
      {/* le barre a gauche */}
      <aside className="sidebar">
        <div className="sidebar-brand">
          <span className="brand-icon">✦</span>
          <span className="brand-name" onClick={fetchNotes}>
            YourNote
          </span>
        </div>

        <button className="new-btn" onClick={handleNewNote}>
          + New Note
        </button>

        <div className="sidebar-section">
          <p className="sidebar-label">Filter by Priority</p>
          {["All", "Haute", "Moyenne", "Basse"].map((p) => (
            <button
              key={p}
              onClick={() => setFilterPriority(p)}
              className={`filter-btn${filterPriority === p ? " active" : ""}`}
            >
              <span className={priorityDotClass[p]}></span>
              {p}
              <span className="filter-count">{counts[p]}</span>
            </button>
          ))}
        </div>

        <div className="sidebar-bottom">
          <button className="logout-btn" onClick={handleLogout}>
            ← Sign out
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="main">
        {/* Header */}
        <div className="notes-header">
          <div>
            <h1 className="header-title">
              {filterPriority === "All"
                ? "All Notes"
                : `${filterPriority} Priority`}
            </h1>
            <p className="header-sub">
              {filtered.length} note{filtered.length !== 1 ? "s" : ""}
            </p>
          </div>
          <input
            type="text"
            placeholder="Search notes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="search-input"
          />
        </div>

        {showForm && (
          <NoteForm
            fetchNotes={fetchNotes}
            editingNote={editingNote}
            setEditingNote={setEditingNote}
            onClose={handleFormClose}
          />
        )}

        {/* Notes */}
        {loading ? (
          <div className="empty-state">
            <span className="empty-icon">⟳</span>
            <p>Loading your notes...</p>
          </div>
        ) : (
          <NoteList
            notes={filtered}
            fetchNotes={fetchNotes}
            setEditingNote={handleEditingNote}
          />
        )}
      </main>
    </div>
  );
}
