// Generated. Do not edit — regenerate with `specs webcomponents`.
import { LitElement, html, css, unsafeCSS, nothing } from 'lit';
// @ts-ignore — vite resolves `?inline` to the stylesheet text
import styles0 from './host.css?inline';
import './light.css';
import { MenuItemDefaults, type MenuItemProps } from './contract';
import { glyphStyle, glyphUrlFor } from '../../_runtime';
import '../MenuShortcut/scaffold';

const TAG = 'menu-item';

export class MenuItem extends LitElement {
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
    state: { type: String },
    icon: { type: String },
    hasShortcut: { type: Boolean, attribute: 'has-shortcut' },
    label: { type: String },
    description: { type: String },
  };

  declare state: MenuItemProps['state'];
  declare icon: MenuItemProps['icon'];
  declare hasShortcut: MenuItemProps['hasShortcut'];
  declare label: MenuItemProps['label'];
  declare description: MenuItemProps['description'];

  constructor() {
    super();
    Object.assign(this, MenuItemDefaults);
  }

  willUpdate() {
    this.setAttribute('data-element', 'root');
    { const v = this.state === "disabled" ? 'true' : null; if (v == null || v === false) this.removeAttribute('aria-disabled'); else this.setAttribute('aria-disabled', v === true ? '' : String(v)); }
  }

  render() {
    return html`
        ${this.icon != null ? html`
          <span class="menu-item__star" data-element="star" style=${glyphStyle(glyphUrlFor(this.icon))} aria-hidden="true"></span>
        ` : nothing}
        <div class="menu-item__body" part="body" data-element="body">
          <div class="menu-item__row" part="row" data-element="row">
            <span class="menu-item__label" part="label" data-element="label">${this.label}</span>
            ${this.hasShortcut ? html`
              <menu-shortcut class="menu-item__menu-shortcut" part="menuShortcut" data-element="menuShortcut" .shortcut=${"⇧A"}></menu-shortcut>
            ` : nothing}
          </div>
          ${this.description != null ? html`
            <span class="menu-item__description" part="description" data-element="description">${this.description}</span>
          ` : nothing}
        </div>
    `;
  }
}

// The registry is global — the authored and generated copies share a tag;
// whichever module loads first wins.
if (!customElements.get(TAG)) customElements.define(TAG, MenuItem);
