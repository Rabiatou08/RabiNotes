import '../App.css';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createNote } from '../services/noteService';

export default function Home() {
  const [showModal, setShowModal] = useState(false);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      setError('Veuillez remplir tous les champs.');
      return;
    }
    try {
      await createNote({ title, content });
      setSuccess('✅ Note créée avec succès !');
      setTitle('');
      setContent('');
      setError('');
      setTimeout(() => {
        setShowModal(false);
        setSuccess('');
      }, 1500);
    } catch (err) {
      setError("Impossible de créer la note.");
    }
  };

  const closeModal = () => {
    setShowModal(false);
    setTitle('');
    setContent('');
    setError('');
    setSuccess('');
  };

  return (
    <div className="page">
      <div className="hero">
        <h1>🏠 Bienvenue sur RabiNotes</h1>
        <p>Organisez vos notes facilement et rapidement.</p>
        <a href="/notes" className="btn">Voir mes notes →</a>
      </div>

      <div className="cards">
        <div className="card clickable" onClick={() => setShowModal(true)}>
          <h3>📝 Créez</h3>
          <p>Rédigez vos notes en quelques secondes.</p>
        </div>
        <div className="card clickable" onClick={() => navigate('/notes?category=Travail')}>
          <h3>📂 Organisez</h3>
          <p>Classez vos notes par catégorie.</p>
        </div>
        <div className="card clickable" onClick={() => navigate('/notes?search=')}>
          <h3>🔍 Retrouvez</h3>
          <p>Accédez à vos notes à tout moment.</p>
        </div>
      </div>

      {/* MODAL */}
      {showModal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>📝 Nouvelle Note</h2>
              <button className="modal-close" onClick={closeModal}>✕</button>
            </div>
            {success ? (
              <p className="success">{success}</p>
            ) : (
              <form onSubmit={handleCreate} className="modal-form">
                {error && <p className="error">{error}</p>}
                <input
                  type="text"
                  placeholder="Titre de la note"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
                <textarea
                  placeholder="Contenu de la note..."
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  rows={5}
                />
                <div className="modal-actions">
                  <button type="button" className="btn-cancel" onClick={closeModal}>
                    Annuler
                  </button>
                  <button type="submit" className="btn">
                    Créer la note
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}