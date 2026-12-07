// Generated. Do not edit — regenerate with `specs webcomponents`.
import { LitElement, html, css, unsafeCSS, nothing } from 'lit';
// @ts-ignore — vite resolves `?inline` to the stylesheet text
import styles0 from './host.css?inline';
import './light.css';
import { SearchDefaults, type SearchProps } from './contract';
import { glyphStyle, glyphUrl } from '../../_runtime';

const TAG = 'search-el';

export class Search extends LitElement {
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
    valueType: { type: String, attribute: 'value-type' },
    value: { type: String },
  };

  declare state: SearchProps['state'];
  declare valueType: SearchProps['valueType'];
  declare value: SearchProps['value'];

  constructor() {
    super();
    Object.assign(this, SearchDefaults);
  }

  willUpdate() {
    this.setAttribute('data-element', 'root');
    { const v = this.state ?? null; if (v == null || v === false) this.removeAttribute('data-state'); else this.setAttribute('data-state', v === true ? '' : String(v)); }
    { const v = this.state === "disabled" ? true : null; if (v == null || v === false) this.removeAttribute('disabled'); else this.setAttribute('disabled', v === true ? '' : String(v)); }
  }

  /** Fires on click, Enter and Space. */
  onClick?: (e: MouseEvent) => void;
  type?: 'button' | 'submit' | 'reset';

  render() {
    return html`
        <div class="search__input" part="input" data-element="input">
          <span class="search__value" part="value" data-element="value">${this.state === "focus" ? "Value" : (this.state === "hover" ? "Value" : (this.value))}</span>
        </div>
        ${this.valueType === "filled" ? html`
          <span class="search__clear" data-element="clear" style=${glyphStyle(glyphUrl("x"))} aria-hidden="true" type="button" @click=${(e: MouseEvent) => this.onClick?.(e)} @focus=${(e: FocusEvent) => this.onFocus?.(e)} @blur=${(e: FocusEvent) => this.onBlur?.(e)}></span>
        ` : nothing}
        <span class="search__search" data-element="search" style=${glyphStyle(glyphUrl("search"))} aria-hidden="true"></span>
    `;
  }
}

// The registry is global — the authored and generated copies share a tag;
// whichever module loads first wins.
if (!customElements.get(TAG)) customElements.define(TAG, Search);
