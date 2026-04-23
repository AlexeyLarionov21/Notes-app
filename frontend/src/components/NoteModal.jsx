import { useEffect } from "react";
import { useNotesStore } from "../store/noteStore";

const NoteModal = ({ note, onSave, onClose }) => {
  // const [title, setTitle] = useState(note?.title || "");
  // const [content, setContent] = useState(note?.content || "");

  const { title, content, setTitle, setContent, resetForm } = useNotesStore();

  useEffect(() => {
    if (note) {
      setTitle(note.title);
      setContent(note.content);
    } else {
      resetForm();
    }
  }, [note]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;
    onSave(
      note
        ? { ...note, title: title.trim(), content: content.trim() }
        : { title: title.trim(), content: content.trim() },
    );
    resetForm();
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl p-6 w-full max-w-md space-y-4 shadow-2xl"
      >
        <h2 className="text-xl font-bold text-gray-800">
          {note ? "Edit Note" : "New Note"}
        </h2>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          maxLength={100}
          required
        />
        <textarea
          placeholder="Content..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none h-32 resize-none"
          maxLength={1000}
          required
        />
        <div className="flex justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            Save
          </button>
        </div>
      </form>
    </div>
  );
};
export default NoteModal;
