class AppHeader extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        header {
          background-color: var(--primary-color);
          color: white;
          text-align: center;
          padding: 1rem 0;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1),
            0 2px 4px -1px rgba(0, 0, 0, 0.06);
        }
        h1 {
          margin: 0;
        }
        @media (max-width: 600px) {
          header {
            padding: 0.75rem 0;
          }
          header h1 {
            font-size: 1.5rem;
          }
        }
      </style>
      <header>
        <h1>Notes App</h1>
      </header>
    `;
  }
}

customElements.define('app-header', AppHeader);