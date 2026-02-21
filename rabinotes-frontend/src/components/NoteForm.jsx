import { useState } from 'react';

const CATEGORIES = [
  { value: 'Travail', label: 'Travail' },
  { value: 'Personnel', label: 'Personnel' },
  { value: 'Urgent', label: 'Urgent' },
  { value: 'Idees', label: 'Idées' },
];

export default function NoteForm({ onAdd }) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('Personnel');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      setError('Veuillez remplir tous les champs.');
      return;
    }
    setError('');
    await onAdd({ title, content, category });
    setTitle('');
    setContent('');
    setCategory('Personnel');
  };

  return (
    <form className="note-form" onSubmit={handleSubmit}>
      <h2>➕ Nouvelle Note</h2>
      {error && <div className="error">{error}</div>}
      <input
        type="text"
        id="note-title"
        name="note-title"
        placeholder="Titre de la note"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <textarea
        id="note-content"
        name="note-content"
        placeholder="Contenu de la note..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
        rows={4}
      />
      <select
        id="note-category"
        name="note-category"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        {CATEGORIES.map((cat) => (
          <option key={cat.value} value={cat.value}>{cat.label}</option>
        ))}
      </select>
      <button type="submit" className="btn">Ajouter</button>
    </form>
  );
}