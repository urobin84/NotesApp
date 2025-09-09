class ModalDialog extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        .modal-container {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-color: rgba(0, 0, 0, 0.5);
          display: none; /* Hidden by default */
          justify-content: center;
          align-items: center;
          z-index: 1000;
        }
        .modal-container.open {
          display: flex;
        }
        .modal-content {
          position: relative;
          background-color: white;
          padding: 2rem;
          border-radius: 0.75rem;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
          width: 90%;
          max-width: 600px;
        }
        .close-modal {
          position: absolute;
          top: 1rem;
          right: 1rem;
          background: none;
          border: none;
          font-size: 1.5rem;
          cursor: pointer;
          color: #718096;
        }
      </style>
      <div class="modal-container">
        <div class="modal-content" part="content">
          <button class="close-modal" title="Close">&times;</button>
          <slot></slot>
        </div>
      </div>
    `;
    this.modalContainer = this.shadowRoot.querySelector('.modal-container');
    this.closeButton = this.shadowRoot.querySelector('.close-modal');
  }

  connectedCallback() {
    if (this.hasAttribute('no-close-button')) {
      this.closeButton.style.display = 'none';
    }
    this.closeButton.addEventListener('click', () => this.close());
    this.modalContainer.addEventListener('click', (event) => {
      if (event.target === this.modalContainer) this.close();
    });
  }

  open() {
    this.modalContainer.classList.add('open');
    this.classList.add('is-open');
  }
  close() {
    this.modalContainer.classList.remove('open');
    this.classList.remove('is-open');
    this.dispatchEvent(new CustomEvent('close'));
  }
}

customElements.define('modal-dialog', ModalDialog);