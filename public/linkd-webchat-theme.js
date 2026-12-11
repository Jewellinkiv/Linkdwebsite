/* Loaded after the shared widget to give Linkd a bright, readable chat panel. */
(() => {
  const root = document.querySelector('linkd-outreach')?.shadowRoot;
  if (!root || root.querySelector('[data-linkd-launcher-theme]')) return;

  const style = document.createElement('style');
  style.setAttribute('data-linkd-launcher-theme', '');
  style.textContent = `
    .jl-widget-bubble,
    :host([linkd-brand]) .jl-widget-bubble {
      background: #fff;
      color: #0e203d;
      border: 2px solid #285bb9;
      box-shadow: 0 4px 20px rgb(0 0 0 / 25%);
    }
    .jl-widget-bubble:hover,
    :host([linkd-brand]) .jl-widget-bubble:hover {
      background: #edf4ff;
      color: #0e203d;
      opacity: 1;
    }
    .jl-widget-bubble:focus-visible,
    :host([linkd-brand]) .jl-widget-bubble:focus-visible {
      outline: 3px solid #285bb9;
      outline-offset: 3px;
    }
    :host([linkd-brand]) .jl-widget-panel {
      background: #fff;
      color: #172942;
      border: 1px solid #b8cbe5;
    }
    :host([linkd-brand]) .jl-panel-header {
      background: #edf4ff;
      color: #172942;
      border-bottom: 1px solid #c6d6ec;
    }
    :host([linkd-brand]) .jl-panel-close {
      background: #fff;
      color: #173b71;
      border: 1px solid #b8cbe5;
      border-radius: 8px;
      min-width: 36px;
      min-height: 36px;
      opacity: 1;
    }
    :host([linkd-brand]) .jl-panel-close:focus-visible {
      outline-color: #285bb9;
    }
    :host([linkd-brand]) .jl-header-icon,
    :host([linkd-brand]) .jl-messages-area,
    :host([linkd-brand]) .jl-panel-body,
    :host([linkd-brand]) .jl-powered-by {
      background: #fff;
    }
    :host([linkd-brand]) .jl-welcome-bubble {
      background: #f0f6ff;
      color: #263e60;
    }
    :host([linkd-brand]) .jl-form-group :is(input, textarea) {
      background: #fff;
      color: #172942;
      border-color: #9cb1ce;
    }
    :host([linkd-brand]) .jl-form-group :is(input, textarea)::placeholder {
      color: #536680;
      opacity: 1;
    }
    :host([linkd-brand]) .jl-submit-btn {
      background: #edcfa1;
      color: #172942;
      border: 1px solid #caa569;
    }
    :host([linkd-brand]) .jl-submit-btn:hover {
      background: #f5dfbc;
      color: #172942;
    }
  `;
  root.append(style);
})();
