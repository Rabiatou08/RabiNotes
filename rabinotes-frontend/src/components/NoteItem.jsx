const CATEGORY_COLORS = {
  Travail: { bg: '#eff6ff', border: '#bfdbfe', text: '#1d4ed8' },
  Personnel: { bg: '#f5f3ff', border: '#ddd6fe', text: '#6d28d9' },
  Urgent: { bg: '#fff1f2', border: '#fecdd3', text: '#be123c' },
  Idees: { bg: '#f0fdf4', border: '#bbf7d0', text: '#15803d' },
};

const CATEGORY_LABELS = {
  Travail: 'Travail',
  Personnel: 'Personnel',
  Urgent: 'Urgent',
  Idees: 'Idées',
};

export default function NoteItem({ note, onDelete, onEdit }) {
  const category = note.category || 'Personnel';
  const colors = CATEGORY_COLORS[category] || CATEGORY_COLORS['Personnel'];

  const exportPDF = () => {
    const content = `
      <html>
        <head>
          <meta charset="utf-8" />
          <title>${note.title}</title>
          <style>
            body { font-family: Segoe UI, sans-serif; padding: 40px; color: #1a1a2e; }
            h1 { color: #4f46e5; border-bottom: 2px solid #ede9fe; padding-bottom: 10px; }
            .category { display: inline-block; padding: 4px 12px; border-radius: 20px;
              background: ${colors.bg}; color: ${colors.text}; font-size: 13px; margin-bottom: 20px; }
            p { line-height: 1.7; color: #444; }
            .date { color: #aaa; font-size: 12px; margin-top: 30px; }
          </style>
        </head>
        <body>
          <h1>${note.title}</h1>
          <div class="category">🏷️ ${CATEGORY_LABELS[category] || category}</div>
          <p>${note.content.replace(/\n/g, '<br/>')}</p>
          <div class="date">Créé le : ${new Date(note.createdAt).toLocaleDateString('fr-FR')}</div>
        </body>
      </html>
    `;
    const blob = new Blob([content], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const win = window.open(url, '_blank');
    win.onload = () => {
      win.print();
      URL.revokeObjectURL(url);
    };
  };

  return (
    <div className="note-card">
      <div
        className="note-category"
        style={{
          backgroundColor: colors.bg,
          border: `1px solid ${colors.border}`,
          color: colors.text,
        }}
      >
        🏷️ {CATEGORY_LABELS[category] || category}
      </div>
      <h3>{note.title}</h3>
      <p>{note.content}</p>
      <div className="note-actions">
  <button className="btn-edit" onClick={() => onEdit(note)} title="Modifier">
    ✏️ Modifier
  </button>
  <button className="btn-pdf" onClick={exportPDF} title="Exporter en PDF">
    📄 PDF
  </button>
  <button className="btn-delete" onClick={() => onDelete(note._id)} title="Supprimer">
    🗑️ Supprimer
  </button>
</div>
    </div>
  );
}