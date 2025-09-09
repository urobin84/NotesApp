class NoteItem extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });

    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          background-color: white;
          border-radius: 0.75rem;
          box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1),
            0 1px 2px 0 rgba(0, 0, 0, 0.06);
          padding: 1rem;
          transition: transform 0.2s, box-shadow 0.2s, background-color 0.2s;
        }
        :host([starred]) {
          background-color: #fffff0; /* Light ivory for starred notes */
        }
        :host(:hover) {
          transform: translateY(-5px);
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1),
            0 4px 6px -2px rgba(0, 0, 0, 0.05);
        }
        .note-content {
          flex-grow: 1;
          cursor: pointer;
        }
        h3 {
          font-size: 1.25rem;
          margin: 0 0 0.5rem;
          color: var(--primary-color);
        }
        p {
          font-size: 1rem;
          color: #4a5568;
          margin: 0 0 1rem;
        }
        .note-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .note-actions {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        .action-button {
          background: none;
          border: none;
          cursor: pointer;
          font-size: 1.2rem;
          color: #a0aec0;
          padding: 0;
          transition: color 0.2s;
        }
        .action-button:hover {
          color: var(--primary-color);
        }
        small {
          color: #718096;
          font-size: 0.8rem;
        }
        .star-button {
          background: none;
          border: none;
          cursor: pointer;
          font-size: 1.5rem;
          color: #cbd5e0;
          padding: 0;
          line-height: 1;
        }
        .star-button.starred {
          color: #f6e05e;
        }
      </style>
      <div class="note-content">
        <h3></h3>
        <p></p>
      </div>
      <div class="note-footer">
        <small></small>
        <div class="note-actions">
          <button class="star-button" title="Toggle Star"></button>
          <button class="action-button archive-button" title="Archive Note"></button>
          <button class="action-button delete-button" title="Delete Note">🗑️</button>
        </div>
      </div>
    `;

    this._noteContent = this.shadowRoot.querySelector('.note-content');
    this._titleElement = this.shadowRoot.querySelector('h3');
    this._bodyElement = this.shadowRoot.querySelector('p');
    this._dateElement = this.shadowRoot.querySelector('small');
    this._starButton = this.shadowRoot.querySelector('.star-button');

    this._attachEventListeners();
  }

  _attachEventListeners() {
    this._starButton.addEventListener('click', () => {
      this.dispatchEvent(new CustomEvent('toggle-star', {
        detail: { noteId: this._note.id },
        bubbles: true,
        composed: true,
      }));
    });

    this.shadowRoot.querySelector('.archive-button').addEventListener('click', () => {
      const eventName = this._note.archived ? 'unarchive-note' : 'archive-note';
      this.dispatchEvent(new CustomEvent(eventName, {
        detail: { noteId: this._note.id },
        bubbles: true,
        composed: true,
      }));
    });

    this.shadowRoot.querySelector('.delete-button').addEventListener('click', () => {
      this.dispatchEvent(new CustomEvent('delete-note', {
        detail: { noteId: this._note.id },
        bubbles: true,
        composed: true,
      }));
    });

    this._noteContent.addEventListener('click', () => {
      this.dispatchEvent(
        new CustomEvent('view-note', {
          detail: { note: this._note },
          bubbles: true,
          composed: true,
        }),
      );
    });
  }

  set note(note) {
    this._note = note;
    this.render();
  }

  render() {
    this._titleElement.textContent = this._note.title;
    this._bodyElement.textContent =
      this._note.body.length > 170
        ? this._note.body.substring(0, 170) + '...'
        : this._note.body;
    this._dateElement.textContent = new Date(this._note.createdAt).toLocaleDateString();

    const archiveButton = this.shadowRoot.querySelector('.archive-button');
    if (this._note.archived) {
      archiveButton.innerHTML = '📤';
      archiveButton.title = 'Unarchive Note';
    } else {
      archiveButton.innerHTML = '📥';
      archiveButton.title = 'Archive Note';
    }

    if (this._note.starred) {
      this.setAttribute('starred', '');
      this._starButton.classList.add('starred');
      this._starButton.textContent = '★';
    } else {
      this.removeAttribute('starred');
      this._starButton.classList.remove('starred');
      this._starButton.textContent = '☆';
    }
  }
}

customElements.define('note-item', NoteItem);