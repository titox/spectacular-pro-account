// Generated. Do not edit — regenerate with `specs webcomponents`.
import { LitElement, html, css, unsafeCSS, nothing } from 'lit';
// @ts-ignore — vite resolves `?inline` to the stylesheet text
import styles0 from './host.css?inline';
import './light.css';
import { NavigationPillListDefaults, type NavigationPillListProps } from './contract';

const TAG = 'navigation-pill-list';

export class NavigationPillList extends LitElement {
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
    direction: { type: String, reflect: true },
    link6: { type: Boolean },
    link2: { type: Boolean },
    link5: { type: Boolean },
    link4: { type: Boolean },
    link3: { type: Boolean },
    link1: { type: Boolean },
    link7: { type: Boolean },
  };

  declare direction: NavigationPillListProps['direction'];
  declare link6: NavigationPillListProps['link6'];
  declare link2: NavigationPillListProps['link2'];
  declare link5: NavigationPillListProps['link5'];
  declare link4: NavigationPillListProps['link4'];
  declare link3: NavigationPillListProps['link3'];
  declare link1: NavigationPillListProps['link1'];
  declare link7: NavigationPillListProps['link7'];

  constructor() {
    super();
    Object.assign(this, NavigationPillListDefaults);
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
        ${this.direction === "column" ? html`
          <div class="navigation-pill-list__slot2" part="slot2" data-element="slot2"><slot name="slot2" @slotchange=${this._syncSlot}></slot></div>
        ` : nothing}
        <div class="navigation-pill-list__slot" part="slot" data-element="slot"><slot name="slot" @slotchange=${this._syncSlot}></slot></div>
    `;
  }
}

// The registry is global — the authored and generated copies share a tag;
// whichever module loads first wins.
if (!customElements.get(TAG)) customElements.define(TAG, NavigationPillList);
