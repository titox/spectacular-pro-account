// Generated. Do not edit — regenerate with `specs webcomponents`.
import { LitElement, html, css, unsafeCSS, nothing } from 'lit';
// @ts-ignore — vite resolves `?inline` to the stylesheet text
import styles0 from './host.css?inline';
import './light.css';
import { IconButtonDefaults, type IconButtonProps } from './contract';
import { glyphStyle, glyphUrl, glyphUrlFor } from '../../_runtime';

const TAG = 'icon-button';

export class IconButton extends LitElement {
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
    icon: { type: String },
  };

  declare variant: IconButtonProps['variant'];
  declare state: IconButtonProps['state'];
  declare size: IconButtonProps['size'];
  declare icon: IconButtonProps['icon'];

  constructor() {
    super();
    Object.assign(this, IconButtonDefaults);
  }

  willUpdate() {
    this.setAttribute('data-element', 'root');
    { const v = this.state === "disabled" ? 'true' : null; if (v == null || v === false) this.removeAttribute('aria-disabled'); else this.setAttribute('aria-disabled', v === true ? '' : String(v)); }
  }

  render() {
    return html`
        <span class="icon-button__container" data-element="container" style=${glyphStyle(this.state === "focus" ? glyphUrl("star") : glyphUrlFor(this.icon))} aria-hidden="true"></span>
    `;
  }
}

// The registry is global — the authored and generated copies share a tag;
// whichever module loads first wins.
if (!customElements.get(TAG)) customElements.define(TAG, IconButton);
