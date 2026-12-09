// Generated. Do not edit — regenerate with `specs webcomponents`.
import { LitElement, html, css, unsafeCSS, nothing } from 'lit';
// @ts-ignore — vite resolves `?inline` to the stylesheet text
import styles0 from './host.css?inline';
import './light.css';
import { TextLinkListDefaults, type TextLinkListProps } from './contract';
import '../TextStrong/component';

const TAG = 'text-link-list';

export class TextLinkList extends LitElement {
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
    density: { type: String, reflect: true },
    hasTitle: { type: Boolean, attribute: 'has-title' },
  };

  declare density: TextLinkListProps['density'];
  declare hasTitle: TextLinkListProps['hasTitle'];

  constructor() {
    super();
    Object.assign(this, TextLinkListDefaults);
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
        ${this.hasTitle ? html`
          <div class="text-link-list__title" part="title" data-element="title">
            <text-strong class="text-link-list__text-strong" part="textStrong" data-element="textStrong" .text=${"Text Strong"}></text-strong>
          </div>
        ` : nothing}
        <div class="text-link-list__slot" part="slot" data-element="slot"><slot name="slot" @slotchange=${this._syncSlot}></slot></div>
    `;
  }
}

// The registry is global — the authored and generated copies share a tag;
// whichever module loads first wins.
if (!customElements.get(TAG)) customElements.define(TAG, TextLinkList);
