// Hand-written entry point: emit uses this file in place of scaffold.ts.
// The emit records the loading icon as "x" and never shows the icon slots. This version shows the
// loader icon before the label while loading, and no icon after it.
import { LitElement, html, css, unsafeCSS, nothing } from 'lit';
// @ts-ignore — vite resolves `?inline` to the stylesheet text
import styles0 from './host.css?inline';
import './light.css';
import { ButtonDefaults, type ButtonProps } from './contract';
import { glyphStyle, glyphUrl, glyphUrlFor } from '../../_runtime';

const TAG = 'button-el';

export class Button extends LitElement {
  // The custom element IS the root: the stylesheet targets `:host`, so a
  // caller sizes and places this component by styling the element, as it
  // would any other. `block` is only a floor — a root with auto layout
  // overrides it from the sheet that follows. The floor sits in the same
  // `specs` layer as that sheet: an unlayered declaration would beat the
  // sheet's layered ones regardless of order.
  static styles = [
    css`@layer specs { :host { display: block; } }`,
    unsafeCSS(styles0),
    css`@layer specs { :host([state="loading"]) .button__container { display: block; } }`,
  ];

  static properties = {
    variant: { type: String, reflect: true },
    state: { type: String, reflect: true },
    size: { type: String, reflect: true },
    label: { type: String },
    iconEnd: { type: String, attribute: 'icon-end' },
    iconStart: { type: String, attribute: 'icon-start' },
  };

  declare variant: ButtonProps['variant'];
  declare state: ButtonProps['state'];
  declare size: ButtonProps['size'];
  declare label: ButtonProps['label'];
  declare iconEnd: ButtonProps['iconEnd'];
  declare iconStart: ButtonProps['iconStart'];

  constructor() {
    super();
    Object.assign(this, ButtonDefaults);
  }

  willUpdate() {
    this.setAttribute('data-element', 'root');
    { const v = this.state === "disabled" ? 'true' : null; if (v == null || v === false) this.removeAttribute('aria-disabled'); else this.setAttribute('aria-disabled', v === true ? '' : String(v)); }
  }

  render() {
    const loading = this.state === "loading";
    return html`
        ${loading ? html`<span class="button__container" data-element="container" style=${glyphStyle(glyphUrl("loader"))} aria-hidden="true"></span>` : nothing}
        <span class="button__button" part="button" data-element="button">${loading ? "Button" : this.label}</span>
    `;
  }
}

// The registry is global — the authored and generated copies share a tag;
// whichever module loads first wins.
if (!customElements.get(TAG)) customElements.define(TAG, Button);
