// Generated. Do not edit — regenerate with `specs webcomponents`.
import { LitElement, html, css, unsafeCSS, nothing } from 'lit';
// @ts-ignore — vite resolves `?inline` to the stylesheet text
import styles0 from './host.css?inline';
import './light.css';
import { TextPriceDefaults, type TextPriceProps } from './contract';

const TAG = 'text-price';

export class TextPrice extends LitElement {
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
    size: { type: String, reflect: true },
    price: { type: String },
    label: { type: String },
    currency: { type: String },
  };

  declare size: TextPriceProps['size'];
  declare price: TextPriceProps['price'];
  declare label: TextPriceProps['label'];
  declare currency: TextPriceProps['currency'];

  constructor() {
    super();
    Object.assign(this, TextPriceDefaults);
  }

  render() {
    return html`
        <div class="text-price__price" part="price" data-element="price">
          <span class="text-price__" part="" data-element="">${this.currency}</span>
          <span class="text-price__50" part="50" data-element="50">${this.price}</span>
        </div>
        ${this.label != null ? html`
          <span class="text-price__mo" part="mo" data-element="mo">${this.label}</span>
        ` : nothing}
    `;
  }
}

// The registry is global — the authored and generated copies share a tag;
// whichever module loads first wins.
if (!customElements.get(TAG)) customElements.define(TAG, TextPrice);
