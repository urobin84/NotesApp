class LoadingIndicator extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        .shimmer-wrapper {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
          gap: 1.5rem;
        }
        .shimmer-card {
          background-color: #eaf0f6; /* A brighter, cool-toned gray */
          border-radius: 0.75rem;
          height: 150px;
          position: relative;
          overflow: hidden;
        }
        .shimmer-card::after {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.6), transparent); /* A more prominent shimmer */
          animation: shimmer 1.2s infinite; /* A slightly faster animation */
        }
        @keyframes shimmer {
          100% {
            left: 100%;
          }
        }
      </style>
      <div class="shimmer-wrapper">
        <div class="shimmer-card"></div>
        <div class="shimmer-card"></div>
        <div class="shimmer-card"></div>
        <div class="shimmer-card"></div>
        <div class="shimmer-card"></div>
        <div class="shimmer-card"></div>
      </div>
    `;
  }
}
customElements.define('loading-indicator', LoadingIndicator);