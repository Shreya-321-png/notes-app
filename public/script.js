const API = '/api/notes';
const $ = id => document.getElementById(id);
const form = $('note-form'), idInput = $('note-id'), titleInput = $('title'), contentInput = $('content');
const message = $('message'), notesEl = $('notes'), emptyEl = $('empty'), countEl = $('count');
const saveBtn = $('save-btn'), cancelBtn = $('cancel-btn'), formTitle = $('form-title');
const searchInput = $('search'), counter = $('counter');

let notes = [];

function show(text, type) { message.textContent = text; message.className = type || ''; }

// A stable number from the note id, so every note keeps its own colour and tilt
function hash(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0;
  return h;
}

async function loadNotes() {
  try {
    const res = await fetch(API);
    notes = await res.json();
    render();
  } catch {
    show('Could not load notes. Is the server running?', 'error');
  }
}

function render() {
  const q = searchInput.value.trim().toLowerCase();
  const list = notes.filter(n => !q || n.title.toLowerCase().includes(q) || n.content.toLowerCase().includes(q));

  notesEl.innerHTML = '';
  emptyEl.hidden = list.length > 0;
  emptyEl.textContent = notes.length ? 'No notes match your search.' : 'Your board is empty. Pin your first note.';
  countEl.textContent = notes.length ? `(${notes.length})` : '';

  list.forEach(note => {
    const h = hash(note._id);
    const card = document.createElement('article');
    card.className = 'note c' + (h % 6);
    card.style.setProperty('--r', (((h >> 3) % 5) - 2) * 0.9 + 'deg');

    const title = document.createElement('h3');
    title.textContent = note.title;
    const body = document.createElement('p');
    body.textContent = note.content;
    const date = document.createElement('small');
    date.textContent = new Date(note.updatedAt).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' });

    const actions = document.createElement('div');
    actions.className = 'actions';
    const edit = document.createElement('button');
    edit.textContent = 'Edit';
    edit.onclick = () => startEdit(note);
    const del = document.createElement('button');
    del.className = 'del';
    del.textContent = 'Delete';
    del.onclick = () => removeNote(note._id);
    actions.append(edit, del);

    card.append(title, body, date, actions);
    notesEl.appendChild(card);
  });
}

function startEdit(note) {
  idInput.value = note._id;
  titleInput.value = note.title;
  contentInput.value = note.content;
  updateCounter();
  formTitle.textContent = 'Edit note';
  saveBtn.textContent = 'Save changes';
  cancelBtn.hidden = false;
  show('');
  titleInput.focus();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function resetForm() {
  form.reset();
  idInput.value = '';
  updateCounter();
  formTitle.textContent = 'Note to self';
  saveBtn.textContent = 'Save note';
  cancelBtn.hidden = true;
}

function updateCounter() { counter.textContent = `${contentInput.value.length} / 5000`; }

contentInput.addEventListener('input', updateCounter);
searchInput.addEventListener('input', render);
cancelBtn.addEventListener('click', () => { resetForm(); show(''); });

form.addEventListener('submit', async e => {
  e.preventDefault();
  const title = titleInput.value.trim();
  const content = contentInput.value.trim();
  if (!title || !content) return show('Please add a title and a note.', 'error');

  const id = idInput.value;
  try {
    const res = await fetch(id ? `${API}/${id}` : API, {
      method: id ? 'PUT' : 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, content })
    });
    const data = await res.json();
    if (!res.ok) return show(data.message || 'Something went wrong.', 'error');
    show(id ? 'Note updated.' : 'Note Saved.', 'ok');
    resetForm();
    loadNotes();
  } catch {
    show('Could not reach the server.', 'error');
  }
});

async function removeNote(id) {
  if (!confirm('Delete this note?')) return;
  try {
    const res = await fetch(`${API}/${id}`, { method: 'DELETE' });
    if (!res.ok) return show('Could not delete the note.', 'error');
    if (idInput.value === id) resetForm();
    show('Note deleted.', 'ok');
    loadNotes();
  } catch {
    show('Could not reach the server.', 'error');
  }
}

loadNotes();