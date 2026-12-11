/* Loaded after the shared widget to keep Linkd's launcher visible on dark sections. */
(() => {
  const root = document.querySelector('linkd-outreach')?.shadowRoot;
  if (!root || root.querySelector('[data-linkd-launcher-theme]')) return;

  const style = document.createElement('style');
  style.setAttribute('data-linkd-launcher-theme', '');
  style.textContent = `
    .jl-widget-bubble,
    :host([linkd-brand]) .jl-widget-bubble {
      background: #edcfa1;
      color: #0e203d;
      border: 2px solid #fff;
      box-shadow: 0 4px 20px rgb(0 0 0 / 25%);
    }
    .jl-widget-bubble:hover,
    :host([linkd-brand]) .jl-widget-bubble:hover {
      background: #f5dfbc;
      color: #0e203d;
      opacity: 1;
    }
    .jl-widget-bubble:focus-visible,
    :host([linkd-brand]) .jl-widget-bubble:focus-visible {
      outline: 3px solid #285bb9;
      outline-offset: 3px;
    }
  `;
  root.append(style);
})();
