// Override of the generated scaffold (see overrides.css).
import { LitElement, html, css, unsafeCSS, nothing } from 'lit';
// @ts-ignore — vite resolves `?inline` to the stylesheet text
import styles0 from './host.css?inline';
import './light.css';
// @ts-ignore
import overrides from './overrides.css?inline';
import { NavigationButtonDefaults, type NavigationButtonProps } from './contract';
import { glyphStyle, glyphUrlFor } from '../../_runtime';

const TAG = 'navigation-button';

export class NavigationButton extends LitElement {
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
    state: { type: String, reflect: true },
    direction: { type: String, reflect: true },
    type: { type: String, reflect: true },
    label: { type: String },
    icon: { type: String },
  };

  declare state: NavigationButtonProps['state'];
  declare direction: NavigationButtonProps['direction'];
  declare type: NavigationButtonProps['type'];
  declare label: NavigationButtonProps['label'];
  declare icon: NavigationButtonProps['icon'];

  constructor() {
    super();
    Object.assign(this, NavigationButtonDefaults);
  }

  render() {
    return html`
        ${this.icon != null ? html`
          <span class="navigation-button__star" data-element="star" style=${glyphStyle(glyphUrlFor(this.icon))} aria-hidden="true"></span>
        ` : nothing}
        ${this.label != null ? html`
          <span class="navigation-button__label" part="label" data-element="label">${this.label}</span>
        ` : nothing}
    `;
  }
}

// The registry is global — the authored and generated copies share a tag;
// whichever module loads first wins.
if (!customElements.get(TAG)) customElements.define(TAG, NavigationButton);
