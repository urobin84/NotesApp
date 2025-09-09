import './AppHeader.js';
import './AppFooter.js';
import './NoteControls.js';
import './NoteList.js';
import './NoteForm.js';
import './ModalDialog.js';
import './LoadingIndicator.js';

class NoteApp extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
        }
        .app-layout {
          display: grid;
          grid-template-rows: auto 1fr auto;
          height: 100vh;
        }
        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 1rem;
        }
        main {
          overflow-y: auto;
        }
        .fab {
          position: fixed;
          bottom: 6rem;
          right: 2rem;
          width: 56px;
          height: 56px;
          border-radius: 50%;
          background-color: var(--accent-color);
          color: white;
          border: none;
          font-size: 2rem;
          line-height: 56px;
          text-align: center;
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
          cursor: pointer;
          transition: background-color 0.2s, transform 0.2s;
          z-index: 999;
        }
        .fab:hover {
          background-color: #2c5282;
          transform: scale(1.05);
        }
        .modal-title {
          text-align: center;
          color: var(--primary-color);
          margin-top: 0;
          margin-bottom: 1.5rem;
        }
        .modal-content p {
          margin: 1rem 0 2rem;
          color: #4a5568;
          line-height: 1.5;
        }
        .view-body-content {
          white-space: pre-wrap;
          line-height: 1.6;
          color: #4a5568;
          margin-bottom: 2rem;
          max-height: 60vh;
          overflow-y: auto;
        }
        .view-date {
          display: block;
          text-align: right;
          color: #718096;
          font-size: 0.875rem;
        }
        .modal-actions {
          display: flex;
          justify-content: flex-end;
          gap: 1rem;
        }
        .modal-actions button {
          padding: 0.5rem 1.5rem;
          border: none;
          border-radius: 0.5rem;
          font-size: 1rem;
          cursor: pointer;
          transition: background-color 0.2s, box-shadow 0.2s;
        }
        .button-secondary {
          background-color: #e2e8f0;
          color: #4a5568;
        }
        .button-secondary:hover {
          background-color: #cbd5e0;
        }
        .button-danger {
          background-color: var(--error-color);
          color: white;
        }
        .button-danger:hover {
          background-color: #c53030;
        }
        .empty-state {
          text-align: center;
          color: #718096;
          padding: 4rem;
        }
        .loading-card {
          background-color: white;
          padding: 2rem 3rem;
          border-radius: 0.75rem;
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1),
            0 4px 6px -2px rgba(0, 0, 0, 0.05);
          display: inline-block;
        }
        .loading-content {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1rem;
          color: var(--primary-color);
        }
        .loading-content p {
          margin: 0;
          font-size: 1.1rem;
        }
        .progress-ring-modal__circle {
          stroke-dasharray: 176, 176; /* 2 * PI * 28 */
          stroke-dashoffset: 176;
          transform: rotate(-90deg);
          transform-origin: 50% 50%;
          transition: stroke-dashoffset 0.5s;
        }
        #loading-modal.is-open .progress-ring-modal__circle {
          animation: progress-fill 5s linear forwards;
        }
        @keyframes progress-fill {
          0% {
            stroke-dashoffset: 176;
          }
          100% {
            stroke-dashoffset: 0;
          }
        }
        #loading-modal::part(content) {
          background-color: transparent;
          box-shadow: none;
          padding: 0;
          width: auto;
          max-width: none;
        }
        @media (max-width: 600px) {
          .fab {
            width: 48px;
            height: 48px;
            font-size: 1.75rem;
            line-height: 48px;
            right: 1rem;
          }
        }
      </style>
      <div class="app-layout">
        <app-header></app-header>
        <main>
          <div class="container">
            <note-controls></note-controls>
            <loading-indicator></loading-indicator>
            <note-list style="display: none;"></note-list>
            <div class="empty-state" style="display: none;">
              <h2>No Notes Found</h2>
              <p>Try creating a new note!</p>
            </div>
          </div>
        </main>
        <app-footer></app-footer>

        <modal-dialog id="form-modal">
          <h2 class="modal-title" id="form-modal-title"></h2>
          <note-form></note-form>
        </modal-dialog>

        <modal-dialog id="error-modal">
          <h2 class="modal-title">An Error Occurred</h2>
          <p id="error-modal-message"></p>
          <div class="modal-actions">
            <button id="close-error-btn" class="button-secondary">
              Close
            </button>
          </div>
        </modal-dialog>

        <modal-dialog id="delete-modal">
          <h2 class="modal-title">Confirm Deletion</h2>
          <p>Are you sure you want to delete this note? This action cannot be undone.</p>
          <div class="modal-actions">
            <button id="cancel-delete-btn" class="button-secondary">Cancel</button>
            <button id="confirm-delete-btn" class="button-danger">Delete</button>
          </div>
        </modal-dialog>

        <modal-dialog id="view-modal">
          <h2 class="modal-title" id="view-modal-title"></h2>
          <p class="view-body-content" id="view-modal-body"></p>
          <small class="view-date" id="view-modal-date"></small>
        </modal-dialog>

        <modal-dialog id="loading-modal" no-close-button>
          <div class="loading-card">
            <div class="loading-content">
              <svg class="progress-ring-modal" width="60" height="60">
                <circle class="progress-ring-modal__circle" stroke="var(--primary-color)" stroke-width="4" fill="transparent" r="28" cx="30" cy="30"/>
              </svg>
              <p id="loading-text"></p>
            </div>
          </div>
        </modal-dialog>

        <button id="add-note-fab" class="fab" title="Add New Note">+</button>
      </div>
    `;

    this._apiBaseUrl = process.env.BASE_URL;
    this._starredNotesKey = 'notes-app-starred';
    this._notes = [];
    this._isLoading = true;
    this._isShowingArchived = false;
    this._searchQuery = '';
    this._sortOrder = 'desc';
    this._noteToDeleteId = null;
  }

  connectedCallback() {
    this._noteControls = this.shadowRoot.querySelector('note-controls');
    this._noteList = this.shadowRoot.querySelector('note-list');
    this._loadingIndicator = this.shadowRoot.querySelector('loading-indicator');
    this._emptyState = this.shadowRoot.querySelector('.empty-state');
    this._fab = this.shadowRoot.querySelector('#add-note-fab');

    this._formModal = this.shadowRoot.querySelector('#form-modal');
    this._formModalTitle = this.shadowRoot.querySelector('#form-modal-title');
    this._noteForm = this.shadowRoot.querySelector('note-form');

    this._deleteModal = this.shadowRoot.querySelector('#delete-modal');
    this._confirmDeleteBtn = this.shadowRoot.querySelector('#confirm-delete-btn');
    this._cancelDeleteBtn = this.shadowRoot.querySelector('#cancel-delete-btn');

    this._viewModal = this.shadowRoot.querySelector('#view-modal');
    this._viewModalTitle = this.shadowRoot.querySelector('#view-modal-title');
    this._viewModalBody = this.shadowRoot.querySelector('#view-modal-body');
    this._viewModalDate = this.shadowRoot.querySelector('#view-modal-date');

    this._errorModal = this.shadowRoot.querySelector('#error-modal');
    this._errorModalMessage = this.shadowRoot.querySelector('#error-modal-message');
    this._closeErrorBtn = this.shadowRoot.querySelector('#close-error-btn');

    this._loadingModal = this.shadowRoot.querySelector('#loading-modal');
    this._loadingText = this.shadowRoot.querySelector('#loading-text');

    this._fetchNotes();

    this._addEventListeners();
  }

  _addEventListeners() {
    this._noteControls.addEventListener('search', (e) => this._handleSearch(e.detail));
    this._noteControls.addEventListener('sort', (e) => this._handleSort(e.detail));
    this._noteControls.addEventListener('view-change', (e) => this._handleViewChange(e.detail.view));

    this.shadowRoot.addEventListener('title-change', this._handleTitleValidation.bind(this));
    this.shadowRoot.addEventListener('note-added', this._handleFormSubmit.bind(this));
    this.shadowRoot.addEventListener('toggle-star', this._handleToggleStar.bind(this));
    this.shadowRoot.addEventListener('archive-note', this._handleArchiveNote.bind(this));
    this.shadowRoot.addEventListener('unarchive-note', this._handleUnarchiveNote.bind(this));
    this.shadowRoot.addEventListener('delete-note', this._handleDeleteNote.bind(this));
    this.shadowRoot.addEventListener('view-note', this._handleViewNote.bind(this));

    this._formModal.addEventListener('close', () => {
      this._noteForm.toggleDuplicateTitleError(false);
    });

    this._fab.addEventListener('click', () => this._openAddModal());
    this._confirmDeleteBtn.addEventListener('click', this._confirmDelete.bind(this));
    this._cancelDeleteBtn.addEventListener('click', () => this._deleteModal.close());
    this._closeErrorBtn.addEventListener('click', () => this._errorModal.close());
  }

  get notes() {
    return this._notes;
  }

  async _handleFormSubmit(event) {
    const { title, body } = event.detail;

    this._noteForm.setLoading(true);
    this._loadingText.textContent = 'Saving your note...';
    this._loadingModal.open();

    let success = false;
    try {
      const minTimePromise = new Promise(resolve => setTimeout(resolve, 2000));
      [success] = await Promise.all([
        this._createNote({ title, body }),
        minTimePromise,
      ]);
    } finally {
      this._loadingModal.close();
      this._noteForm.setLoading(false);
      if (success) {
        this._formModal.close();
      }
    }
  }

  _openAddModal() {
    this._formModalTitle.textContent = 'Add New Note';
    this._noteForm.resetForm();
    this._formModal.open();
  }

  _showError(message = 'Something went wrong. Please check your connection and try again.') {
    this._errorModalMessage.textContent = message;
    this._errorModal.open();
  }

  _handleTitleValidation(event) {
    const newTitle = event.detail.title.trim();
    if (!newTitle) {
      this._noteForm.toggleDuplicateTitleError(false);
      return;
    }
    // Validation now only checks against existing notes for new notes.
    const isDuplicate = this._notes.some(
      (note) => note.title.toLowerCase() === newTitle.toLowerCase(),
    );
    this._noteForm.toggleDuplicateTitleError(isDuplicate);
  }

  _handleSearch(query) {
    this._searchQuery = query.toLowerCase();
    this.renderNotes();
  }

  _handleSort(value) {
    this._sortOrder = value;
    this.renderNotes();
  }

  _handleViewChange(view) {
    this._isShowingArchived = view === 'archived';
    this._fetchNotes();
  }

  _handleToggleStar(event) {
    const noteId = event.detail.noteId;
    const note = this._notes.find((n) => n.id === noteId);
    if (note) {
      note.starred = !note.starred;
      this.renderNotes();
      this._saveStarredNotes();
    }
  }

  _handleDeleteNote(event) {
    this._noteToDeleteId = event.detail.noteId;
    this._deleteModal.open();
  }

  async _confirmDelete() {
    this._deleteModal.close();
    this._loadingText.textContent = 'Deleting your note...';
    this._loadingModal.open();

    try {
      const minTimePromise = new Promise(resolve => setTimeout(resolve, 2000));
      await Promise.all([
        this._deleteNote(this._noteToDeleteId),
        minTimePromise,
      ]);
    } finally {
      this._loadingModal.close();
    }
  }

  _handleViewNote(event) {
    const { note } = event.detail;
    this._viewModalTitle.textContent = note.title;
    this._viewModalBody.textContent = note.body;
    this._viewModalDate.textContent = `Created on: ${new Date(
      note.createdAt,
    ).toLocaleString()}`;
    this._viewModal.open();
  }

  async _fetchNotes() {
    this._isLoading = true;
    this.renderNotes();

    const endpoint = this._isShowingArchived ? '/notes/archived' : '/notes';
    try {
      const response = await fetch(`${this._apiBaseUrl}${endpoint}`);
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ message: `Failed to fetch notes. Server responded with status ${response.status}.` }));
        throw new Error(errorData.message);
      }
      const result = await response.json();
      if (result.status === 'success') {
        const starredIds = this._loadStarredNotes();
        this._notes = result.data.map(note => ({
          ...note,
          starred: starredIds.includes(note.id),
        }));
      } else {
        throw new Error(result.message || 'Failed to fetch notes.');
      }
    } catch (error) {
      this._showError(error.message);
      console.error('Error fetching notes:', error);
      this._notes = []; // Clear notes on error to show empty state
    } finally {
      this._isLoading = false;
      this.renderNotes();
    }
  }

  async _createNote(noteData) { // Renamed from _createNote
    try {
      const response = await fetch(`${this._apiBaseUrl}/notes`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(noteData),
      });
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ message: `Failed to create note. Server responded with status ${response.status}.` }));
        throw new Error(errorData.message);
      }
      const result = await response.json();
      if (result.status === 'success') {
        this._fetchNotes(); // Refresh list after creating
        return true;
      } else {
        throw new Error(result.message || 'Failed to create note.');
      }
    } catch (error) {
      this._showError(error.message);
      console.error('Error creating note:', error);
      return false;
    }
  }

  async _deleteNote(noteId) { // Renamed from _deleteNote
    try {
      const response = await fetch(`${this._apiBaseUrl}/notes/${noteId}`, { method: 'DELETE' });
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ message: `Failed to delete note. Server responded with status ${response.status}.` }));
        throw new Error(errorData.message);
      }
      const result = await response.json();
      if (result.status === 'success') {
        this._fetchNotes(); // Refresh list after deleting
        return true;
      } else {
        throw new Error(result.message || 'Failed to delete note.');
      }
    } catch (error) {
      this._showError(error.message);
      console.error(`Error deleting note ${noteId}:`, error);
      return false;
    }
  }

  async _handleArchiveNote(event) {
    const { noteId } = event.detail;
    this._loadingText.textContent = 'Archiving note...';
    this._loadingModal.open();

    try {
      const minTimePromise = new Promise(resolve => setTimeout(resolve, 2000));
      await Promise.all([this._archiveNote(noteId), minTimePromise]);
    } finally {
      this._loadingModal.close();
    }
  }

  async _handleUnarchiveNote(event) {
    const { noteId } = event.detail;
    this._loadingText.textContent = 'Unarchiving note...';
    this._loadingModal.open();
    try {
      const minTimePromise = new Promise(resolve => setTimeout(resolve, 2000));
      await Promise.all([this._unarchiveNote(noteId), minTimePromise]);
    } finally {
      this._loadingModal.close();
    }
  }

  async _archiveNote(noteId) {
    try {
      const response = await fetch(`${this._apiBaseUrl}/notes/${noteId}/archive`, { method: 'POST' });
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ message: `Failed to archive note. Server responded with status ${response.status}.` }));
        throw new Error(errorData.message);
      }
      this._fetchNotes();
      return true;
    } catch (error) {
      this._showError(error.message);
      console.error('Error archiving note:', error);
      return false;
    }
  }

  async _unarchiveNote(noteId) {
    try {
      const response = await fetch(`${this._apiBaseUrl}/notes/${noteId}/unarchive`, { method: 'POST' });
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ message: `Failed to unarchive note. Server responded with status ${response.status}.` }));
        throw new Error(errorData.message);
      }
      this._fetchNotes();
      return true;
    } catch (error) {
      this._showError(error.message);
      console.error('Error unarchiving note:', error);
      return false;
    }
  }

  async _fetchSingleNote(noteId) {
    try {
      const response = await fetch(`${this._apiBaseUrl}/notes/${noteId}`);
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ message: `Failed to fetch note. Server responded with status ${response.status}.` }));
        throw new Error(errorData.message);
      }
      const result = await response.json();
      if (result.status === 'success') {
        const note = result.data;
        this._viewModalTitle.textContent = note.title;
        this._viewModalBody.textContent = note.body;
        this._viewModalDate.textContent = `Created on: ${new Date(
          note.createdAt,
        ).toLocaleString()}`;
      } else {
        throw new Error(result.message || 'Failed to fetch note.');
      }
    } catch (error) {
      this._showError(error.message);
      console.error(`Error fetching note ${noteId}:`, error);
    }
  }

  // --- Starred Notes (Local Storage) ---
  _saveStarredNotes() {
    const starredIds = this._notes.filter(note => note.starred).map(note => note.id);
    localStorage.setItem(this._starredNotesKey, JSON.stringify(starredIds));
  }

  _loadStarredNotes() {
    const data = localStorage.getItem(this._starredNotesKey);
    return data ? JSON.parse(data) : [];
  }

  renderNotes() {
    if (this._isLoading) {
      this._loadingIndicator.style.display = 'grid';
      this._noteList.style.display = 'none';
      this._emptyState.style.display = 'none';
      return;
    }

    this._loadingIndicator.style.display = 'none';

    const filteredNotes = this._notes
      .filter(
        (note) =>
          note.title.toLowerCase().includes(this._searchQuery) ||
          note.body.toLowerCase().includes(this._searchQuery),
      )
      .sort((a, b) => {
        if (a.starred !== b.starred) return a.starred ? -1 : 1; // Starred notes first
        const dateA = new Date(a.createdAt);
        const dateB = new Date(b.createdAt);
        return this._sortOrder === 'asc' ? dateA - dateB : dateB - dateA;
      });

    if (filteredNotes.length > 0) {
      this._noteList.style.display = 'grid';
      this._emptyState.style.display = 'none';
      this._noteList.notes = filteredNotes;
    } else {
      this._noteList.style.display = 'none';
      this._emptyState.style.display = 'block';
    }
  }
}

customElements.define('note-app', NoteApp);