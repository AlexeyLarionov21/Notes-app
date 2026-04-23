import { useEffect, useState } from "react";
// import { useNotes } from "./hooks/useNotes";
import NoteCard from "./components/NoteCard.jsx";
import NoteModal from "./components/NoteModal";
import { useNotesStore } from "./store/noteStore";

const App = () => {
  const { notes, loading, error, addNote, editNote, removeNote, loadNotes } =
    useNotesStore();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingNote, setEditingNote] = useState(null);

  useEffect(() => {
    loadNotes();
  }, []);

  const handleSave = (data) => {
    if (data.id) {
      editNote(data.id, data);
    } else {
      addNote(data);
    }
    setModalOpen(false);
    setEditingNote(null);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Удалить заметку?")) await removeNote(id);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-10">
      <header className="max-w-6xl mx-auto flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">📝 Notes Manager</h1>
        <button
          onClick={() => {
            setEditingNote(null);
            setModalOpen(true);
          }}
          className="bg-emerald-500 text-white px-5 py-2.5 rounded-lg hover:bg-emerald-600 transition shadow"
        >
          + Add Note
        </button>
      </header>

      <main className="max-w-6xl mx-auto">
        {error && (
          <div className="bg-red-50 text-red-600 p-4 rounded-lg mb-6 border border-red-200">
            {error}
          </div>
        )}

        {loading ? (
          <div className="text-center py-20 text-gray-400 animate-pulse">
            Loading notes...
          </div>
        ) : notes.length === 0 ? (
          <div className="text-center py-20 text-gray-400">
            No notes yet. Create one!
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {notes.map((note) => (
              <NoteCard
                key={note.id}
                note={note}
                onEdit={(n) => {
                  setEditingNote(n);
                  setModalOpen(true);
                }}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}
      </main>

      {modalOpen && (
        <NoteModal
          note={editingNote}
          onSave={handleSave}
          onClose={() => setModalOpen(false)}
        />
      )}
    </div>
  );
};

export default App;
