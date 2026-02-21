const express = require('express');
const router = express.Router();
const Note = require('../models/Note');

const VALID_CATEGORIES = ['Travail', 'Personnel', 'Urgent', 'Idees'];

router.get('/', async (req, res) => {
  try {
    const notes = await Note.find().sort({ createdAt: -1 });
    res.json(notes);
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur', error: err.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const { title, content, category } = req.body;
    if (!title || !content)
      return res.status(400).json({ message: 'Titre et contenu requis' });

    const safeCategory = VALID_CATEGORIES.includes(category) ? category : 'Personnel';

    const note = new Note({ title, content, category: safeCategory });
    await note.save();
    res.status(201).json(note);
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur', error: err.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const { title, content, category } = req.body;
    const safeCategory = VALID_CATEGORIES.includes(category) ? category : 'Personnel';

    const note = await Note.findByIdAndUpdate(
      req.params.id,
      { title, content, category: safeCategory },
      { new: true }
    );
    if (!note) return res.status(404).json({ message: 'Note non trouvée' });
    res.json(note);
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur', error: err.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const note = await Note.findByIdAndDelete(req.params.id);
    if (!note) return res.status(404).json({ message: 'Note non trouvée' });
    res.json({ message: 'Note supprimée' });
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur', error: err.message });
  }
});

module.exports = router;