import '../App.css';
import NoteList from '../components/NoteList';
import NoteForm from '../components/NoteForm';
import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getNotes, createNote, deleteNote, updateNote } from '../services/noteService';

const CATEGORIES = [
  { value: 'Toutes', label: 'Toutes' },
  { value: 'Travail', label: 'Travail' },
  { value: 'Personnel', label: 'Personnel' },
  { value: 'Urgent', label: 'Urgent' },
  { value: 'Idees', label: 'Idées' },
];

export default function Notes() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editNote, setEditNote] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editContent, setEditContent] = useState('');
  const [editCategory, setEditCategory] = useState('Personnel');

  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get('search') || '';
  const activeCategory = searchParams.get('category') || 'Toutes';

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    try {
      const data = await getNotes();
      setNotes(data);
    } catch (err) {
      setError('Impossible de charger les notes.');
    } finally {
      setLoading(false);
    }
  };

  const setSearch = (value) => {
    const params = {};
    if (value) params.search = value;
    if (activeCategory !== 'Toutes') params.category = activeCategory;
    setSearchParams(params);
  };

  const setActiveCategory = (value) => {
    const params = {};
    if (search) params.search = search;
    if (value !== 'Toutes') params.category = value;
    setSearchParams(params);
  };

  const addNote = async (note) => {
    try {
      const newNote = await createNote(note);
      setNotes([newNote, ...notes]);
    } catch (err) {
      setError("Impossible d'ajouter la note.");
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteNote(id);
      setNotes(notes.filter((n) => n._id !== id));
    } catch (err) {
      setError('Impossible de supprimer la note.');
    }
  };

  const handleEdit = (note) => {
    setEditNote(note);
    setEditTitle(note.title);
    setEditContent(note.content);
    setEditCategory(note.category || 'Personnel');
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!editTitle.trim() || !editContent.trim()) return;
    try {
      const updated = await updateNote(editNote._id, {
        title: editTitle,
        content: editContent,
        category: editCategory,
      });
      setNotes(notes.map((n) => (n._id === updated._id ? updated : n)));
      setEditNote(null);
    } catch (err) {
      setError('Impossible de modifier la note.');
    }
  };

  const closeModal = () => {
    setEditNote(null);
    setEditTitle('');
    setEditContent('');
    setEditCategory('Personnel');
  };

  const filteredNotes = notes.filter((note) => {
    const matchSearch =
      note.title.toLowerCase().includes(search.toLowerCase()) ||
      note.content.toLowerCase().includes(search.toLowerCase());
    const noteCategory = note.category || 'Personnel';
    const matchCategory =
      activeCategory === 'Toutes' || noteCategory === activeCategory;
    return matchSearch && matchCategory;
  });

  const count = filteredNotes.length;

  return (
    <div className="page">
      <h1>📓 Mes Notes</h1>
      {error && <div className="error">{error}</div>}

      <NoteForm onAdd={addNote} />

      <div className="search-bar">
        <span className="search-icon">🔍</span>
        <input
          type="text"
          placeholder="Rechercher une note..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        {search && (
          <button className="search-clear" onClick={() => setSearch('')}>✕</button>
        )}
      </div>

      <div className="category-filters">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.value}
            className={`filter-btn ${activeCategory === cat.value ? 'active' : ''}`}
            onClick={() => setActiveCategory(cat.value)}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="notes-count" translate="no">
        {count} note{count !== 1 ? 's' : ''} trouvée{count !== 1 ? 's' : ''}
      </div>

      {loading ? (
        <div className="empty">Chargement...</div>
      ) : (
        <NoteList notes={filteredNotes} onDelete={handleDelete} onEdit={handleEdit} />
      )}

      {editNote && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>✏️ Modifier la note</h2>
              <button className="modal-close" onClick={closeModal}>✕</button>
            </div>
            <form onSubmit={handleUpdate} className="modal-form">
              <input
                type="text"
                id="edit-title"
                name="edit-title"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                placeholder="Titre"
              />
              <textarea
                id="edit-content"
                name="edit-content"
                value={editContent}
                onChange={(e) => setEditContent(e.target.value)}
                placeholder="Contenu"
                rows={5}
              />
              <select
                id="edit-category"
                name="edit-category"
                value={editCategory}
                onChange={(e) => setEditCategory(e.target.value)}
              >
                {CATEGORIES.filter(c => c.value !== 'Toutes').map((cat) => (
                  <option key={cat.value} value={cat.value}>{cat.label}</option>
                ))}
              </select>
              <div className="modal-actions">
                <button type="button" className="btn-cancel" onClick={closeModal}>
                  Annuler
                </button>
                <button type="submit" className="btn">
                  Sauvegarder
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}