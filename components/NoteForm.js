class NoteForm extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        form {
          display: flex;
          flex-direction: column;
        }
        .form-group {
          margin-bottom: 1rem;
        }
        label {
          display: block;
          margin-bottom: 0.5rem;
          font-weight: 700;
        }
        input,
        textarea {
          width: 100%;
          padding: 0.75rem;
          border: 1px solid #e2e8f0;
          border-radius: 0.5rem;
          box-sizing: border-box;
          transition: border-color 0.2s;
        }
        input:focus,
        textarea:focus {
          outline: none;
          border-color: var(--accent-color);
        }
        .error-message {
          color: var(--error-color);
          font-size: 0.875rem;
          margin-top: 0.5rem;
          display: none;
        }
        .error-message.show {
          display: block;
        }
        .submit-button {
          background-color: var(--primary-color);
          color: white;
          padding: 0.75rem;
          border: none;
          border-radius: 0.5rem;
          font-size: 1rem;
          cursor: pointer;
          transition: background-color 0.2s;
        }
        .submit-button:hover {
          background-color: var(--accent-color);
        }
        .submit-button:disabled {
          background-color: #a0aec0;
          cursor: not-allowed;
        }
      </style>
      <form>
        <div class="form-group">
          <label for="title">Title</label>
          <input type="text" id="title" name="title" required />
          <div class="error-message" id="title-error">Title cannot be empty.</div>
          <div class="error-message" id="title-duplicate-error"></div>
        </div>
        <div class="form-group">
          <label for="body">Note Content</label>
          <textarea id="body" name="body" rows="5" required></textarea>
          <div class="error-message" id="body-error">Note content cannot be empty.</div>
        </div>
        <button type="submit" class="submit-button">
          Save Note
        </button>
      </form>
    `;

    this.form = this.shadowRoot.querySelector('form');
    this.titleInput = this.shadowRoot.querySelector('#title');
    this.bodyInput = this.shadowRoot.querySelector('#body');
    this.submitButton = this.shadowRoot.querySelector('.submit-button');

    this._isTitleDuplicate = false;

    this.titleInput.addEventListener('input', () => {
      this.validateInput(this.titleInput, 'Title cannot be empty.');
      this.dispatchEvent(new CustomEvent('title-change', {
        detail: { title: this.titleInput.value },
        bubbles: true,
        composed: true,
      }));
      this._updateButtonState();
    });

    this.bodyInput.addEventListener('input', () => {
      this.validateInput(this.bodyInput, 'Note content cannot be empty.');
      this._updateButtonState();
    });

    this.form.addEventListener('submit', (event) => {
      event.preventDefault();

      // Explicitly re-run validations on submit to show error messages
      this.validateInput(this.titleInput, 'Title cannot be empty.');
      this.validateInput(this.bodyInput, 'Note content cannot be empty.');

      // Stop submission if any validation fails
      if (this.titleInput.value.trim() === '' || this.bodyInput.value.trim() === '' || this._isTitleDuplicate) {
        return;
      }

      // If all validations pass, dispatch the event
      const title = this.titleInput.value;
      const body = this.bodyInput.value;
      this.dispatchEvent(
        new CustomEvent('note-added', { detail: { title, body }, bubbles: true, composed: true }),
      );
      this.resetForm();
    });
  }

  validateInput(input, message) {
    const errorElement = this.shadowRoot.querySelector(`#${input.id}-error`);
    if (input.validity.valueMissing) {
      errorElement.innerText = message;
      errorElement.classList.add('show');
    } else {
      errorElement.classList.remove('show');
    }
  }

  toggleDuplicateTitleError(show, message = 'A note with this title already exists.') {
    const errorElement = this.shadowRoot.querySelector('#title-duplicate-error');
    this._isTitleDuplicate = show;
    if (show) {
      errorElement.textContent = message;
      errorElement.classList.add('show');
    } else {
      errorElement.classList.remove('show');
    }
    this._updateButtonState();
  }

  setLoading(isLoading) {
    this.submitButton.disabled = isLoading;
  }

  _updateButtonState() {
    const isTitleEmpty = this.titleInput.value.trim() === '';
    const isBodyEmpty = this.bodyInput.value.trim() === '';
    this.submitButton.disabled = isTitleEmpty || isBodyEmpty || this._isTitleDuplicate;
  }

  setNoteData(note) {
    this.titleInput.value = note.title;
    this.bodyInput.value = note.body;
    this._updateButtonState();
  }

  resetForm() {
    this.form.reset();
    this._isTitleDuplicate = false;
    this.shadowRoot
      .querySelectorAll('.error-message.show')
      .forEach((el) => el.classList.remove('show'));
    this.setLoading(false);
    this._updateButtonState();
  }
}

customElements.define('note-form', NoteForm);