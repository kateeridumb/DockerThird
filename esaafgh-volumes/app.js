const express = require("express");
const fs = require("fs");
const bodyParser = require("body-parser");

const app = express();
const PORT = 3000;
const FILE_PATH = "./data/notes.json";

app.use(bodyParser.json());

function readNotes() {
  if (!fs.existsSync(FILE_PATH)) {
    fs.writeFileSync(FILE_PATH, "[]");
  }
  const data = fs.readFileSync(FILE_PATH);
  return JSON.parse(data);
} 

function writeNotes(notes) {
  fs.writeFileSync(FILE_PATH, JSON.stringify(notes, null, 2));
}

app.get("/notes", (req, res) => {
  const notes = readNotes();
  res.json(notes);
});

app.post("/notes", (req, res) => {
  const notes = readNotes();
  const newNote = {
    id: Date.now(),
    text: req.body.text || "Без текста"
  };
  notes.push(newNote);
  writeNotes(notes);
  res.status(201).json(newNote);
});

app.get("/", (req, res) => {
  res.send("Сервер работает! Используй /notes для списка заметок.");
});

app.listen(PORT, () => {
  console.log(`Notes app running on http://localhost:${PORT}`);
});
