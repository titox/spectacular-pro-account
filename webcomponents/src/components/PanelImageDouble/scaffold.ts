// Generated. Do not edit — regenerate with `specs webcomponents`.
import { LitElement, html, css, unsafeCSS, nothing } from 'lit';
// @ts-ignore — vite resolves `?inline` to the stylesheet text
import styles0 from './host.css?inline';
import './light.css';
import { PanelImageDoubleDefaults, type PanelImageDoubleProps } from './contract';

const TAG = 'panel-image-double';

export class PanelImageDouble extends LitElement {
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

  declare platform: PanelImageDoubleProps['platform'];

  constructor() {
    super();
    Object.assign(this, PanelImageDoubleDefaults);
  }

  render() {
    return html`
        <div class="panel-image-double__image" part="image" data-element="image">
        </div>
        <div class="panel-image-double__image" part="image" data-element="image">
        </div>
    `;
  }
}

// The registry is global — the authored and generated copies share a tag;
// whichever module loads first wins.
if (!customElements.get(TAG)) customElements.define(TAG, PanelImageDouble);
