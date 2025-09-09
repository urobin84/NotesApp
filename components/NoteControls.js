class NoteControls extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        .controls {
          position: sticky;
          top: 0;
          background-color: var(--secondary-color);
          padding: 2rem 0;
          z-index: 10;
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
        }
        .toggle-archive-btn {
          padding: 0.75rem 1rem;
          border: 1px solid #e2e8f0;
          border-radius: 0.5rem;
          font-family: inherit;
          font-size: 1rem;
          background-color: white;
          cursor: pointer;
          transition: background-color 0.2s, border-color 0.2s;
        }
        .toggle-archive-btn:hover {
          background-color: #f7fafc;
        }
        .search-wrapper {
          position: relative;
          flex-grow: 1;
          min-width: 200px;
        }
        .search-wrapper::before {
          content: '🔍';
          position: absolute;
          left: 0.75rem;
          top: 50%;
          transform: translateY(-50%);
          color: #a0aec0;
        }
        #search-input, .dropdown-button {
          padding: 0.75rem;
          border: 1px solid #e2e8f0;
          border-radius: 0.5rem;
          font-family: inherit;
          font-size: 1rem;
          box-sizing: border-box;
          background-color: white;
        }
        #search-input {
          width: 100%;
          padding-left: 2.5rem;
        }
        .custom-dropdown {
          position: relative;
          display: inline-block;
        }
        .dropdown-button {
          cursor: pointer;
          display: flex;
          justify-content: space-between;
          align-items: center;
          width: 200px;
          -webkit-appearance: none;
          -moz-appearance: none;
          appearance: none;
        }
        .dropdown-arrow {
          transition: transform 0.2s ease-in-out;
          font-size: 0.8rem;
        }
        .custom-dropdown.open .dropdown-arrow {
          transform: rotate(180deg);
        }
        .dropdown-content {
          display: none;
          position: absolute;
          background-color: white;
          min-width: 200px;
          box-shadow: 0 8px 16px 0 rgba(0,0,0,0.1);
          z-index: 11;
          border-radius: 0.5rem;
          overflow: hidden;
          margin-top: 0.25rem;
        }
        .dropdown-content a {
          color: var(--text-color);
          padding: 12px 16px;
          text-decoration: none;
          display: block;
        }
        .dropdown-content a:hover {
          background-color: var(--secondary-color);
        }
        .custom-dropdown.open .dropdown-content {
          display: block;
        }
        #search-input:focus, .dropdown-button:focus, .toggle-archive-btn:focus {
          outline: none;
          border-color: var(--accent-color);
        }
        @media (max-width: 600px) {
          .controls {
            padding: 1.5rem 0;
          }
        }
      </style>
      <div class="controls">
        <div class="search-wrapper">
          <input type="search" id="search-input" placeholder="Search notes..." />
        </div>
        <div class="custom-dropdown" id="sort-dropdown">
          <button class="dropdown-button" aria-haspopup="listbox" aria-expanded="false">
            <span id="sort-value-display">Newest First</span>
            <span class="dropdown-arrow">▼</span>
          </button>
          <div class="dropdown-content" role="listbox">
            <a href="#" data-value="desc" role="option">Newest First</a>
            <a href="#" data-value="asc" role="option">Oldest First</a>
          </div>
        </div>
        <button class="toggle-archive-btn">🗄️ View Archived</button>
      </div>
    `;
  }

  connectedCallback() {
    this.searchInput = this.shadowRoot.querySelector('#search-input');
    this.sortDropdown = this.shadowRoot.querySelector('#sort-dropdown');
    this.sortValueDisplay = this.shadowRoot.querySelector('#sort-value-display');
    this.toggleArchiveBtn = this.shadowRoot.querySelector('.toggle-archive-btn');
    this._isArchivedView = false;

    this.searchInput.addEventListener('input', (event) => {
      this.dispatchEvent(new CustomEvent('search', { detail: event.target.value }));
    });

    const dropdownButton = this.sortDropdown.querySelector('.dropdown-button');
    const dropdownContent = this.sortDropdown.querySelector('.dropdown-content');

    dropdownButton.addEventListener('click', (event) => {
      event.stopPropagation();
      this.sortDropdown.classList.toggle('open');
      dropdownButton.setAttribute('aria-expanded', this.sortDropdown.classList.contains('open'));
    });

    dropdownContent.addEventListener('click', (event) => {
      if (event.target.tagName === 'A') {
        event.preventDefault();
        const value = event.target.dataset.value;
        const text = event.target.textContent;
        this.sortValueDisplay.textContent = text;
        this.sortDropdown.classList.remove('open');
        this.dispatchEvent(new CustomEvent('sort', { detail: value }));
      }
    });

    this.toggleArchiveBtn.addEventListener('click', () => {
      this._isArchivedView = !this._isArchivedView;
      this.toggleArchiveBtn.innerHTML = this._isArchivedView ? '📄 View Active' : '🗄️ View Archived';
      this.dispatchEvent(new CustomEvent('view-change', { detail: { view: this._isArchivedView ? 'archived' : 'active' } }));
    });

    window.addEventListener('click', () => {
      if (this.sortDropdown.classList.contains('open')) {
        this.sortDropdown.classList.remove('open');
        dropdownButton.setAttribute('aria-expanded', 'false');
      }
    });
  }
}
customElements.define('note-controls', NoteControls);