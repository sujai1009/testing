const express = require('express');
let storage = [];
// Initialize Express application
const app = express();
app.use(express.json());

// Create a new note
app.post('/notes', (req, res) => {
    const { name, content } = req.body;
    let node = {
        "id": storage.length + 1,
        "name" : name,
        "content" : content
    };

    storage.push(node);

    res.status(201).send({ id: node.insertId, name, content });
});

// Get all notes
app.get('/notes', (req, res) => {
    res.json(storage);
});

// Get one notes by id
app.get('/notes/:id', (req, res) => {
    const notesId = parseInt(req.params.id);
    const notes = storage.find(u => u.id === notesId);

    if (notes) {
        res.json(notes);
    } else {
        res.status(404).json({ message: 'Notes not found' }); // Return 404 if not found
    }
});

// Update a notes
app.put('/notes/:id', (req, res) => {
    const { id } = req.params;
    const { name, content } = req.body;

    const notesId = parseInt(req.params.id);
    const notesIndex = storage.findIndex(u => u.id === notesId);

    if (notesIndex !== -1) {
        let temp = storage[notesIndex];
        temp.name = name;
        temp.content = content;

        storage[notesIndex] = temp;
        res.json(storage[notesIndex]);
    } else {
        res.status(404).json({ message: 'Notes not found' });
    }
});

// Delete a notes
app.delete('/notes/:id', (req, res) => {
    const notesId = parseInt(req.params.id);
    const notesIndex = storage.findIndex(u => u.id === notesId);

    if (notesIndex !== -1) {
        storage.splice(notesIndex, 1);
        res.json("Notes deleted");
    } else {
        res.status(404).json({ message: 'Notes not found' });
    }
});

// Start the server
app.listen(5000, () => {
    console.log('Server listening at http://localhost:5000');
});