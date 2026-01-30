class SupportMe extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._isOpen = false;
  }

  static get observedAttributes() {
    return ['paypal', 'buymecoffee', 'mode', 'text'];
  }

  connectedCallback() {
    this.render();
  }

  attributeChangedCallback() {
    this.render();
  }

  toggle() {
    this._isOpen = !this._isOpen;
    this.render();
  }

  render() {
    const paypal = this.getAttribute('paypal');
    const bmc = this.getAttribute('buymecoffee');
    const mode = this.getAttribute('mode') || 'fab'; // fab, inline, sticky
    const text = this.getAttribute('text') || 'Support Me';

    const glassStyle = `
      background: rgba(255, 255, 255, 0.1);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      border: 1px solid rgba(255, 255, 255, 0.2);
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
    `;

    this.shadowRoot.innerHTML = `
      <style>
        :host {
          --primary-color: #ffdd00;
          --text-color: #ffffff;
          --font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
          font-family: var(--font-family);
        }

        .container {
          display: flex;
          gap: 12px;
        }

        /* FAB Mode */
        :host([mode="fab"]), :host(:not([mode])) {
          position: fixed;
          bottom: 20px;
          right: 20px;
          z-index: 9999;
        }

        /* Sticky Mode */
        :host([mode="sticky"]) {
          position: fixed;
          bottom: 0;
          left: 0;
          right: 0;
          z-index: 9999;
          ${glassStyle}
          padding: 10px 20px;
          justify-content: center;
          display: flex;
          border-left: none;
          border-right: none;
          border-bottom: none;
        }

        /* Inline Mode */
        :host([mode="inline"]) {
          display: block;
          margin: 20px 0;
        }

        .fab-btn {
          width: 56px;
          height: 56px;
          border-radius: 50%;
          background: var(--primary-color);
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          border: none;
          outline: none;
        }

        .fab-btn:hover {
          transform: scale(1.1);
        }

        .fab-btn svg {
          width: 28px;
          height: 28px;
          fill: #000;
        }

        .menu {
          display: flex;
          gap: 12px;
        }

        /* Menu layout for FAB */
        :host([mode="fab"]) .menu, :host(:not([mode])) .menu {
          position: absolute;
          bottom: 70px;
          right: 0;
          flex-direction: column;
          opacity: 0;
          transform: translateY(20px) scale(0.9);
          pointer-events: none;
          transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        :host([mode="fab"]) .menu.open, :host(:not([mode])) .menu.open {
          opacity: 1;
          transform: translateY(0) scale(1);
          pointer-events: auto;
        }

        /* Menu layout for Inline/Sticky */
        :host([mode="inline"]) .menu, :host([mode="sticky"]) .menu {
          flex-direction: row;
          align-items: center;
          flex-wrap: wrap;
        }

        .item {
          ${glassStyle}
          padding: 10px 18px;
          border-radius: 12px;
          color: var(--text-color);
          text-decoration: none;
          display: flex;
          align-items: center;
          gap: 10px;
          white-space: nowrap;
          transition: all 0.2s;
          font-weight: 500;
        }

        .item:hover {
          background: rgba(255, 255, 255, 0.2);
          transform: translateY(-2px);
        }

        /* Text label for Inline/Sticky */
        .prompt-text {
          color: var(--text-color);
          font-weight: 600;
          margin-right: 8px;
        }

        :host([mode="fab"]) .prompt-text { display: none; }

        .item svg {
          width: 20px;
          height: 20px;
          fill: currentColor;
        }

        .paypal-icon { color: #0070ba; fill: white !important; }
        .bmc-icon { color: #ffdd00; fill: black !important; }
        
        .item.paypal { background: #0070ba; border: none; }
        .item.bmc { background: #ffdd00; color: #000; border: none; }
      </style>

      ${mode === 'fab' ? `
        <div class="menu ${this._isOpen ? 'open' : ''}">
          ${this.renderLinks(paypal, bmc)}
        </div>
        <button class="fab-btn" id="trigger">
          <svg viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
        </button>
      ` : `
        <div class="menu">
          <span class="prompt-text">${text}</span>
          ${this.renderLinks(paypal, bmc)}
        </div>
      `}
    `;

    const trigger = this.shadowRoot.getElementById('trigger');
    if (trigger) {
      trigger.addEventListener('click', (e) => {
        e.stopPropagation();
        this.toggle();
      });
    }

    if (mode === 'fab') {
      document.addEventListener('click', () => {
        if (this._isOpen) {
          this._isOpen = false;
          this.render();
        }
      });
    }
  }

  renderLinks(paypal, bmc) {
    let html = '';
    if (bmc) {
      html += `
        <a href="https://www.buymeacoffee.com/${bmc}" target="_blank" class="item bmc">
          <svg class="bmc-icon" viewBox="0 0 24 24"><path d="M20.216 6.415l-.132-.666c-.209-1.052-1.122-1.805-2.191-1.805h-.545V3.5c0-.276-.224-.5-.5-.5H3.5c-.276 0-.5.224-.5.5v11c0 2.228 1.636 4.07 3.766 4.42l.74 1.849c.143.358.491.591.874.591h5.24c.383 0 .731-.233.874-.591l.741-1.849c2.13-.35 3.765-2.192 3.765-4.42V6.415zM17.5 5.944h.412c.535 0 .991.376 1.096.902l.103.522c.074.373.074.746.015 1.119l-.022.14H17.5V5.944zM15 14.42c0 1.699-1.341 3.08-3 3.08H7c-1.659 0-3-1.381-3-3.08V4h11v10.42z"/></svg>
          Buy Me a Coffee
        </a>
      `;
    }
    if (paypal) {
      html += `
        <a href="https://www.paypal.me/${paypal}" target="_blank" class="item paypal">
          <svg class="paypal-icon" viewBox="0 0 24 24"><path d="M7.076 21.337H2.47a.641.641 0 0 1-.633-.74L4.944 3.72a.641.641 0 0 1 .632-.54h7.522c1.895 0 3.11.36 3.9 1.15.755.754 1.077 1.83.958 3.197-.132 1.517-.796 2.723-1.92 3.493-1.137.781-2.583 1.085-4.322 1.085h-1.365a.641.641 0 0 0-.632.541l-1.076 6.84a.641.641 0 0 1-.632.541z"/></svg>
          PayPal
        </a>
      `;
    }
    return html;
  }
}

customElements.define('support-me', SupportMe);
