// Generated. Do not edit — regenerate with `specs webcomponents`.
import { LitElement, html, css, unsafeCSS, nothing } from 'lit';
// @ts-ignore — vite resolves `?inline` to the stylesheet text
import styles0 from './host.css?inline';
import './light.css';
import { CardDefaults, type CardProps } from './contract';
import { glyphStyle, glyphUrlFor } from '../../_runtime';

const TAG = 'card-el';

export class Card extends LitElement {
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
    assetType: { type: String, attribute: 'asset-type', reflect: true },
    variant: { type: String, reflect: true },
    direction: { type: String, reflect: true },
    button: { type: Boolean },
    heading: { type: String },
    body: { type: String },
    icon: { type: String },
  };

  declare assetType: CardProps['assetType'];
  declare variant: CardProps['variant'];
  declare direction: CardProps['direction'];
  declare button: CardProps['button'];
  declare heading: CardProps['heading'];
  declare body: CardProps['body'];
  declare icon: CardProps['icon'];

  constructor() {
    super();
    Object.assign(this, CardDefaults);
  }

  firstUpdated() {
    this.renderRoot.querySelectorAll('slot').forEach((s) => this._collapseSlot(s));
  }

  _syncSlot(e: Event) {
    this._collapseSlot(e.target as HTMLSlotElement);
  }

  _collapseSlot(slot: HTMLSlotElement) {
    const filled = slot.assignedNodes({ flatten: true })
      .some((n) => n.nodeType !== Node.TEXT_NODE || (n.textContent ?? '').trim() !== '');
    slot.parentElement?.toggleAttribute('data-empty', !filled);
  }

  render() {
    return html`
        ${this.icon != null ? html`
          <span class="card__info" data-element="info" style=${glyphStyle(glyphUrlFor(this.icon))} aria-hidden="true"></span>
        ` : nothing}
        ${this.assetType === "image" ? html`
          <div class="card__image" part="image" data-element="image">
          </div>
        ` : nothing}
        <div class="card__body2" part="body2" data-element="body2"><slot name="body2" @slotchange=${this._syncSlot}></slot></div>
    `;
  }
}

// The registry is global — the authored and generated copies share a tag;
// whichever module loads first wins.
if (!customElements.get(TAG)) customElements.define(TAG, Card);
