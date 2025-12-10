const express = require('express');
const app = express();

app.use(express.json());

// In-memory data storage
let notes = [
    {
        id: "1",
        content: "HTML is easy",
        important: true
    },
    {
        id: "2",
        content: "Browser can execute only JavaScript",
        important: false
    },
    {
        id: "3",
        content: "GET and POST are the most important methods of HTTP protocol",
        important: true
    }
]


app.get('/', (req, res) => {
    res.send('<h1>Hello World and people!</h1>');
});

// API RESTful Endpoints
app.get('/api/notes', (req, res) => {
    res.json(notes);
});

app.get('/api/notes/:id', (req, res) => {
    const id = req.params.id;
    const note = notes.find(note => note.id === id);
    if (note) {
        res.json(note);
    } else {
        res.status(404).send('Note not found');
    }
});

const generateId = () => {
    const maxId = notes.length > 0 ? Math.max(...notes.map(n => Number(n.id))) : 0;
    return (maxId + 1).toString();
}

app.post('/api/notes', (req, res) => {
    req.body.id = generateId();
    const newNote = req.body;
    if (!newNote.content) {
        return res.status(400).json({ error: 'Content is required' });
    }
    notes.push(newNote);
    res.status(201).json(newNote);
});

app.delete('/api/notes/:id', (req, res) => {
    const id = req.params.id.trim();
    if (!id) {
        return res.status(400).json({ error: 'ID is required' });
    }
    const exists = notes.some(note => note.id === id);
    if (!exists) {
        return res.status(404).json({ error: 'Note not found' });
    }
    notes = notes.filter(note => note.id !== id);
    return res.status(204).end();
});

app.put('/api/notes/:id', express.json(), (req, res) => {
    const id = req.params.id;
    const updatedNote = req.body;
    notes = notes.map(note => note.id === id ? updatedNote : note);
    res.json(updatedNote);
});

app.patch('/api/notes/:id', (req, res) => {
    const id = req.params.id;
    const noteToUpdate = notes.find(note => note.id === id);

    if (!noteToUpdate) {
        return res.status(404).json({ error: 'Note not found' });
    }

    const updatedNote = { ...noteToUpdate, ...req.body };

    notes = notes.map(note => note.id === id ? updatedNote : note);
    res.json(updatedNote);
});


// Server configuration
const PORT = 3001;
app.listen(PORT, () => {
    console.log(`🚀Server is running on 🖥️ http://localhost:${PORT}`);
});