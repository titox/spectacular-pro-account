// Override of the generated scaffold (see overrides.css).
import { LitElement, html, css, unsafeCSS, nothing } from 'lit';
// @ts-ignore — vite resolves `?inline` to the stylesheet text
import styles0 from './host.css?inline';
import './light.css';
// @ts-ignore
import overrides from './overrides.css?inline';
import { NotificationDefaults, type NotificationProps } from './contract';
import '../IconButton/scaffold';

const TAG = 'notification-el';

export class Notification extends LitElement {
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
    variant: { type: String, reflect: true },
    dismissible: { type: Boolean },
    icon: { type: String },
    hasIcon: { type: Boolean, attribute: 'has-icon' },
    hasButton: { type: Boolean, attribute: 'has-button' },
    title: { type: String },
    body: { type: String },
  };

  declare variant: NotificationProps['variant'];
  declare dismissible: NotificationProps['dismissible'];
  declare icon: NotificationProps['icon'];
  declare hasIcon: NotificationProps['hasIcon'];
  declare hasButton: NotificationProps['hasButton'];
  declare title: NotificationProps['title'];
  declare body: NotificationProps['body'];

  constructor() {
    super();
    Object.assign(this, NotificationDefaults);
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
        <div class="notification__title2" part="title2" data-element="title2"><slot name="title2" @slotchange=${this._syncSlot}></slot></div>
        ${this.variant === 'alert' && this.dismissible ? html`<icon-button class="notification__close" icon="x" variant="subtle" state="default" size="small" style="position: absolute; inset-block-start: -8px; inset-inline-end: -8px; flex-shrink: 0"></icon-button>` : nothing}
    `;
  }
}

// The registry is global — the authored and generated copies share a tag;
// whichever module loads first wins.
if (!customElements.get(TAG)) customElements.define(TAG, Notification);
