import axios from "axios";

const api = axios.create({ baseURL: "http://localhost:5000/api" });

export const fetchNotes = () => api.get("/notes");
export const createNote = (data) => api.post("/notes", data);
export const updateNote = (id, data) => api.put(`/notes/${id}`, data);
export const deleteNote = (id) => api.delete(`/notes/${id}`);
