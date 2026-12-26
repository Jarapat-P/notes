const field = document.querySelector('textarea');
const list = document.querySelector('ul');
const error = document.querySelector('#error');

function readNotes() {
  return JSON.parse(localStorage.getItem('notes') || '[]');
}

function displayNotes(notes) {
  list.replaceChildren(...notes.map(text => {
    const item = document.createElement('li');
    item.textContent = text;
    return item;
  }));
}

try {
  displayNotes(readNotes());
} catch {
  error.textContent = 'Could not load saved notes.';
}

document.querySelector('form').addEventListener('submit', event => {
  event.preventDefault();
  const text = field.value.trim();
  if (!text) return;
  try {
    const notes = [text, ...readNotes()];
    localStorage.setItem('notes', JSON.stringify(notes));
    displayNotes(notes);
    field.value = '';
    error.textContent = '';
    field.focus();
  } catch {
    error.textContent = 'Could not save this note. Check browser storage.';
  }
});

function updateStatus() {
  document.querySelector('#offline').hidden = navigator.onLine;
}
updateStatus();
window.addEventListener('online', updateStatus);
window.addEventListener('offline', updateStatus);

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').catch(() => {
    error.textContent = 'Offline access could not be set up.';
  });
}
