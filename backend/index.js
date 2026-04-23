const express = require("express");
const cors = require("cors");
const fs = require("fs").promises;
const path = require("path");
const { v4: uuidv4 } = require("uuid");

const app = express();
const PORT = 5000;
const NOTES_FILE = path.join(__dirname, "notes.json");

app.use(cors());
app.use(express.json());

const readNotes = async () => {
  try {
    const data = await fs.readFile(NOTES_FILE, "utf-8");
    return JSON.parse(data);
  } catch (err) {
    if (err.code === "ENOENT") return [];
    console.error("Ошибка при чтении файла:", err);
    throw new Error("Не удалось прочитать заметки");
  }
};

const writeNotes = async (notes) =>
  await fs.writeFile(NOTES_FILE, JSON.stringify(notes, null, 2));

const validateNote = (req, res, next) => {
  const { title, content } = req.body;
  if (!title?.trim() || !content?.trim()) {
    return res.status(400).json({ error: "Title and content required" });
  }
  next();
};

app.get("/api/notes", async (req, res) => {
  try {
    const notes = await readNotes();
    res.json(notes);
  } catch {
    res.status(500).json({ error: "Failed to fetch notes" });
  }
});

app.post("/api/notes", validateNote, async (req, res) => {
  const { title, content } = req.body;
  if (!title?.trim() || !content?.trim())
    return res.status(400).json({ error: "Title and content are required" });
  if (title.length > 100 || content.length > 1000)
    return res
      .status(400)
      .json({ error: "Title ≤ 100 chars, Content ≤ 1000 chars" });

  const notes = await readNotes();
  const newNote = {
    id: uuidv4(),
    title: title.trim(),
    content: content.trim(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  notes.push(newNote);
  await writeNotes(notes);
  res.status(201).json(newNote);
});

app.put("/api/notes/:id", validateNote, async (req, res) => {
  const { id } = req.params;
  const { title, content } = req.body;
  if (!title?.trim() || !content?.trim())
    return res.status(400).json({ error: "Title and content are required" });

  const notes = await readNotes();
  const index = notes.findIndex((n) => n.id === id);
  if (index === -1) return res.status(404).json({ error: "Note not found" });

  notes[index] = {
    ...notes[index],
    title: title.trim(),
    content: content.trim(),
    updatedAt: new Date().toISOString(),
  };
  await writeNotes(notes);
  res.json(notes[index]);
});

app.delete("/api/notes/:id", async (req, res) => {
  const { id } = req.params;
  const notes = await readNotes();
  const filtered = notes.filter((n) => n.id !== id);
  if (filtered.length === notes.length)
    return res.status(404).json({ error: "Note not found" });

  await writeNotes(filtered);
  res.status(200).json({ message: "Note deleted" });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Internal server error" });
});

app.listen(PORT, () => console.log(`Backend: http://localhost:${PORT}`));
