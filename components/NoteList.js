import './NoteItem.js';

class NoteList extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        .note-list {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
          gap: 1.5rem;
          padding-bottom: 7rem; /* Space for FAB and breathing room */
        }
        @media (max-width: 600px) {
          .note-list {
            grid-template-columns: 1fr;
          }
        }
      </style>
      <div class="note-list"></div>
    `;
    this.notesContainer = this.shadowRoot.querySelector('.note-list');
  }

  set notes(notes) {
    this.render(notes);
  }

  render(notes) {
    this.notesContainer.innerHTML = '';
    notes.forEach((note) => {
      const noteItem = document.createElement('note-item');
      noteItem.note = note;
      this.notesContainer.appendChild(noteItem);
    });
  }
}

customElements.define('note-list', NoteList);