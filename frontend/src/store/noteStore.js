import { create } from "zustand";
import {
  fetchNotes,
  createNote,
  updateNote,
  deleteNote,
} from "../services/api";

export const useNotesStore = create((set, get) => ({
  title: "",
  content: "",

  setTitle: (newTitle) => set({ title: newTitle }),
  setContent: (newContent) => set({ content: newContent }),
  resetForm: () => set({ title: "", content: "" }),
  //
  notes: [],
  loading: false,
  error: null,

  loadNotes: async () => {
    set({ loading: true, error: null });
    try {
      const response = await fetchNotes();
      set({ notes: response.data || [], loading: false });
    } catch (err) {
      set({ error: err.message, loading: false });
    }
  },

  addNote: async (data) => {
    try {
      const response = await createNote(data);
      set((state) => ({
        notes: [response.data, ...state.notes],
      }));
    } catch (err) {
      set({ error: err.message });
    }
  },

  editNote: async (id, data) => {
    try {
      const response = await updateNote(id, data);
      set((state) => ({
        notes: state.notes.map((n) => (n.id === id ? response.data : n)),
      }));
    } catch (err) {
      set({ error: err.message });
    }
  },

  removeNote: async (id) => {
    try {
      await deleteNote(id);
      set((state) => ({
        notes: state.notes.filter((n) => n.id !== id),
      }));
    } catch (err) {
      set({ error: err.message });
    }
  },
}));
