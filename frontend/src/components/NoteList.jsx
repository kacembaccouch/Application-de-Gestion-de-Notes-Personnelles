import NoteItem from "./NoteItem";
import "../styles.css";

export default function NoteList({ notes, fetchNotes, setEditingNote }) {
  if (notes.length === 0) {
    return (
      <div className="notes-empty">
        <span className="notes-empty-icon">✦</span>
        <p className="notes-empty-title">No notes here</p>
        <p className="notes-empty-sub">Create a new note to get started</p>
      </div>
    );
  }

  return (
    <div className="notes-grid">
      {notes.map((note) => (
        <NoteItem
          key={note.id}
          note={note}
          fetchNotes={fetchNotes}
          setEditingNote={setEditingNote}
        />
      ))}
    </div>
  );
}
