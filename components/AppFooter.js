class AppFooter extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        footer {
          text-align: center;
          padding: 1rem;
          background-color: var(--primary-color);
          color: white;
        }
        p {
          margin: 0;
        }
        @media (max-width: 600px) {
          footer {
            font-size: 0.875rem;
            padding: 0.75rem;
          }
        }
      </style>
      <footer>
        <p>&copy; 2024 Notes App | Created by robincode</p>
      </footer>
    `;
  }
}

customElements.define('app-footer', AppFooter);