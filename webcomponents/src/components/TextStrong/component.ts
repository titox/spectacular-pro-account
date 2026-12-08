// Override of the generated scaffold: Semi Bold must be weight 600, the free-tier emit writes 700.
import { LitElement, html, css, unsafeCSS, nothing } from 'lit';
// @ts-ignore — vite resolves `?inline` to the stylesheet text
import styles0 from './host.css?inline';
import './light.css';
import { type TextStrongProps } from './contract';

const TAG = 'text-strong';

export class TextStrong extends LitElement {
  // The custom element IS the root: the stylesheet targets `:host`, so a
  // caller sizes and places this component by styling the element, as it
  // would any other. `block` is only a floor — a root with auto layout
  // overrides it from the sheet that follows. The floor sits in the same
  // `specs` layer as that sheet: an unlayered declaration would beat the
  // sheet's layered ones regardless of order.
  static styles = [
    css`@layer specs { :host { display: block; } }`,
    unsafeCSS(styles0),
    css`@layer specs { :host { font-weight: 600; } }`,
  ];

  static properties = {
    text: { type: String },
  };

  declare text: TextStrongProps['text'];

  render() {
    return html`
        ${this.text}
    `;
  }
}

// The registry is global — the authored and generated copies share a tag;
// whichever module loads first wins.
if (!customElements.get(TAG)) customElements.define(TAG, TextStrong);
