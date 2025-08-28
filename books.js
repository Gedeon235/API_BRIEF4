const express = require('express');
const router = express.Router();
const db = require('./database');

// GET /books — Liste tous les livres
router.get('/', (req, res) => {
  db.all('SELECT * FROM books', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// POST /books — Ajoute un livre avec validation
router.post('/', (req, res) => {
  const { title, author } = req.body;

  // Validation des champs
  if (!title || !author || title.trim() === '' || author.trim() === '') {
    return res.status(400).json({
      error: 'Le titre et l’auteur sont requis et ne doivent pas être vides.'
    });
  }

  db.run(
    'INSERT INTO books (title, author) VALUES (?, ?)',
    [title.trim(), author.trim()],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.status(201).json({
        id: this.lastID,
        title: title.trim(),
        author: author.trim()
      });
    }
  );
});

module.exports = router;
