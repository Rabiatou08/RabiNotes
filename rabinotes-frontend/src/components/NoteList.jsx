import NoteItem from './NoteItem';

export default function NoteList({ notes, onDelete, onEdit }) {
  if (notes.length === 0) {
    return <p className="empty">Aucune note trouvée.</p>;
  }

  return (
    <div className="notes-grid">
      {notes.map((note) => (
        <NoteItem
          key={note._id}
          note={note}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </div>
  );
}