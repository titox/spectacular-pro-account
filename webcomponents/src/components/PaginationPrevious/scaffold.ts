// Generated. Do not edit — regenerate with `specs webcomponents`.
import { LitElement, html, css, unsafeCSS, nothing } from 'lit';
// @ts-ignore — vite resolves `?inline` to the stylesheet text
import styles0 from './host.css?inline';
import './light.css';
import { PaginationPreviousDefaults, type PaginationPreviousProps } from './contract';
import { glyphStyle, glyphUrl } from '../../_runtime';

const TAG = 'pagination-previous';

export class PaginationPrevious extends LitElement {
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
  };

  declare state: PaginationPreviousProps['state'];

  constructor() {
    super();
    Object.assign(this, PaginationPreviousDefaults);
  }

  willUpdate() {
    this.setAttribute('data-element', 'root');
    { const v = this.state === "disabled" ? 'true' : null; if (v == null || v === false) this.removeAttribute('aria-disabled'); else this.setAttribute('aria-disabled', v === true ? '' : String(v)); }
  }

  render() {
    return html`
        <span class="pagination-previous__arrow-left" data-element="arrowLeft" style=${glyphStyle(glyphUrl("arrow-left"))} aria-hidden="true"></span>
        <span class="pagination-previous__previous" part="previous" data-element="previous">Previous</span>
    `;
  }
}

// The registry is global — the authored and generated copies share a tag;
// whichever module loads first wins.
if (!customElements.get(TAG)) customElements.define(TAG, PaginationPrevious);
