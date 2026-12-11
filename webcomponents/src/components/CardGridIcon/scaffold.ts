// Generated. Do not edit — regenerate with `specs webcomponents`.
import { LitElement, html, css, unsafeCSS, nothing } from 'lit';
// @ts-ignore — vite resolves `?inline` to the stylesheet text
import styles0 from './host.css?inline';
import './light.css';
import { CardGridIconDefaults, type CardGridIconProps } from './contract';
import '../TextContentHeading/component';

const TAG = 'card-grid-icon';

export class CardGridIcon extends LitElement {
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
    platform: { type: String, reflect: true },
  };

  declare platform: CardGridIconProps['platform'];

  constructor() {
    super();
    Object.assign(this, CardGridIconDefaults);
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
        <text-content-heading class="card-grid-icon__text-content-heading" part="textContentHeading" data-element="textContentHeading" .subheading=${"Subheading"} .heading=${"Heading"} .align=${"start"}></text-content-heading>
        <div class="card-grid-icon__cards" part="cards" data-element="cards"><slot name="cards" @slotchange=${this._syncSlot}></slot></div>
    `;
  }
}

// The registry is global — the authored and generated copies share a tag;
// whichever module loads first wins.
if (!customElements.get(TAG)) customElements.define(TAG, CardGridIcon);
