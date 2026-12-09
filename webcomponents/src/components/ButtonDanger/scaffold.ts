// Generated. Do not edit — regenerate with `specs webcomponents`.
import { LitElement, html, css, unsafeCSS, nothing } from 'lit';
// @ts-ignore — vite resolves `?inline` to the stylesheet text
import styles0 from './host.css?inline';
import './light.css';
import { ButtonDangerDefaults, type ButtonDangerProps } from './contract';
import { glyphStyle, glyphUrl, glyphUrlFor } from '../../_runtime';

const TAG = 'button-danger';

export class ButtonDanger extends LitElement {
  // The custom element IS the root: the stylesheet targets `:host`, so a
  // caller sizes and places this component by styling the element, as it
  // would any other. `block` is only a floor — a root with auto layout
  // overrides it from the sheet that follows. The floor sits in the same
  // `specs` layer as that sheet: an unlayered declaration would beat the
  // sheet's layered ones regardless of order.
  static styles = [
    css`@layer specs { :host { display: block; } }`,
    unsafeCSS(styles0),
  ];

  static properties = {
    variant: { type: String, reflect: true },
    state: { type: String },
    size: { type: String, reflect: true },
    label: { type: String },
    iconEnd: { type: String, attribute: 'icon-end' },
    iconStart: { type: String, attribute: 'icon-start' },
  };

  declare variant: ButtonDangerProps['variant'];
  declare state: ButtonDangerProps['state'];
  declare size: ButtonDangerProps['size'];
  declare label: ButtonDangerProps['label'];
  declare iconEnd: ButtonDangerProps['iconEnd'];
  declare iconStart: ButtonDangerProps['iconStart'];

  constructor() {
    super();
    Object.assign(this, ButtonDangerDefaults);
  }

  willUpdate() {
    this.setAttribute('data-element', 'root');
    { const v = this.state === "disabled" ? 'true' : null; if (v == null || v === false) this.removeAttribute('aria-disabled'); else this.setAttribute('aria-disabled', v === true ? '' : String(v)); }
  }

  render() {
    return html`
        ${this.iconEnd != null ? html`
          <span class="button-danger__container" data-element="container" style=${glyphStyle(this.state === "focus" ? glyphUrl("x") : glyphUrlFor(this.iconEnd))} aria-hidden="true"></span>
        ` : nothing}
        <span class="button-danger__button" part="button" data-element="button">${this.state === "focus" ? "Button" : (this.label)}</span>
        ${this.iconEnd != null ? html`
          <span class="button-danger__container" data-element="container" style=${glyphStyle(this.state === "focus" ? glyphUrl("x") : glyphUrlFor(this.iconEnd))} aria-hidden="true"></span>
        ` : nothing}
    `;
  }
}

// The registry is global — the authored and generated copies share a tag;
// whichever module loads first wins.
if (!customElements.get(TAG)) customElements.define(TAG, ButtonDanger);
