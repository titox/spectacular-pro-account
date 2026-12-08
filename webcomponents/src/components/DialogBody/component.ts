// Override of the generated scaffold: card fidelity fixes (see overrides.css).
import { LitElement, html, css, unsafeCSS, nothing } from 'lit';
// @ts-ignore — vite resolves `?inline` to the stylesheet text
import styles0 from './host.css?inline';
import './light.css';
import './light-overrides.css';
// @ts-ignore
import overrides from './overrides.css?inline';
import { DialogBodyDefaults, type DialogBodyProps } from './contract';
import '../IconButton/scaffold';

const TAG = 'dialog-body';

export class DialogBody extends LitElement {
  // The custom element IS the root: the stylesheet targets `:host`, so a
  // caller sizes and places this component by styling the element, as it
  // would any other. `block` is only a floor — a root with auto layout
  // overrides it from the sheet that follows. The floor sits in the same
  // `specs` layer as that sheet: an unlayered declaration would beat the
  // sheet's layered ones regardless of order.
  static styles = [
    css`@layer specs { :host { display: block; } }`,
    unsafeCSS(styles0),
    unsafeCSS(overrides),
  ];

  static properties = {
    type: { type: String, reflect: true },
    dismissible: { type: Boolean },
    body: { type: String },
    heading: { type: String },
  };

  declare type: DialogBodyProps['type'];
  declare dismissible: DialogBodyProps['dismissible'];
  declare body: DialogBodyProps['body'];
  declare heading: DialogBodyProps['heading'];

  constructor() {
    super();
    Object.assign(this, DialogBodyDefaults);
  }

  firstUpdated() {
    this.renderRoot.querySelectorAll('slot').forEach((s) => this._collapseSlot(s));
  }

  _syncSlot(e: Event) {
    // Inside a dialog the start button is bordered (Figma), not plain text.
    (e.target as HTMLSlotElement).assignedElements({ flatten: true }).forEach((el) =>
      el.querySelectorAll('button-group').forEach((g) => { (g as any).startVariant = 'neutral'; }));
    this._collapseSlot(e.target as HTMLSlotElement);
  }

  _collapseSlot(slot: HTMLSlotElement) {
    const filled = slot.assignedNodes({ flatten: true })
      .some((n) => n.nodeType !== Node.TEXT_NODE || (n.textContent ?? '').trim() !== '');
    slot.parentElement?.toggleAttribute('data-empty', !filled);
  }

  render() {
    return html`
        <div class="dialog-body__slot" part="slot" data-element="slot"><slot name="slot" @slotchange=${this._syncSlot}></slot></div>
        ${this.type === "sheet" ? html`
          <div class="dialog-body__layer" part="layer" data-element="layer"><slot name="layer" @slotchange=${this._syncSlot}></slot></div>
        ` : nothing}
        ${this.dismissible ? html`
          <icon-button class="dialog-body__icon-button" part="iconButton" data-element="iconButton" .icon=${"x"} .variant=${"subtle"} .state=${"default"} .size=${"small"}></icon-button>
        ` : nothing}
    `;
  }
}

// The registry is global — the authored and generated copies share a tag;
// whichever module loads first wins.
if (!customElements.get(TAG)) customElements.define(TAG, DialogBody);
