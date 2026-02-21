const BASE_URL = 'http://localhost:5000/api/notes';

export async function getNotes() {
  const res = await fetch(BASE_URL);
  if (!res.ok) throw new Error('Erreur lors de la récupération des notes');
  return res.json();
}

export async function createNote(note) {
  const res = await fetch(BASE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(note),
  });
  if (!res.ok) throw new Error('Erreur lors de la création de la note');
  return res.json();
}

export async function updateNote(id, note) {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(note),
  });
  if (!res.ok) throw new Error('Erreur lors de la modification de la note');
  return res.json();
}

export async function deleteNote(id) {
  const res = await fetch(`${BASE_URL}/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error('Erreur lors de la suppression de la note');
  return res.json();
}