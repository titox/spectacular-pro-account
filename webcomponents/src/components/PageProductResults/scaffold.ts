// Generated. Do not edit — regenerate with `specs webcomponents`.
import { LitElement, html, css, unsafeCSS, nothing } from 'lit';
// @ts-ignore — vite resolves `?inline` to the stylesheet text
import styles0 from './host.css?inline';
import './light.css';
import { PageProductResultsDefaults, type PageProductResultsProps } from './contract';
import '../IconButton/scaffold';
import '../Search/scaffold';
import '../TagToggleGroup/component';

const TAG = 'page-product-results';

export class PageProductResults extends LitElement {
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

  declare platform: PageProductResultsProps['platform'];

  constructor() {
    super();
    Object.assign(this, PageProductResultsDefaults);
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
        <div class="page-product-results__filter-menu" part="filterMenu" data-element="filterMenu">
          <div class="page-product-results__slot" part="slot" data-element="slot"><slot name="slot" @slotchange=${this._syncSlot}></slot></div>
        </div>
        <div class="page-product-results__section-product-grid" part="sectionProductGrid" data-element="sectionProductGrid">
          <div class="page-product-results__filter-bar" part="filterBar" data-element="filterBar">
            <div class="page-product-results__search-filter" part="searchFilter" data-element="searchFilter">
              <icon-button class="page-product-results__icon-button" part="iconButton" data-element="iconButton" .icon=${this.platform === "mobile" ? "sliders" : ("menu")} .variant=${"primary"} .state=${"default"} .size=${"medium"}></icon-button>
              <search-el class="page-product-results__search" part="search" data-element="search" .value=${"Search"} .state=${"default"} .valueType=${"placeholder"}></search-el>
            </div>
            <tag-toggle-group class="page-product-results__tag-toggle-group" part="tagToggleGroup" data-element="tagToggleGroup" .slot=${this.slot}></tag-toggle-group>
          </div>
          <div class="page-product-results__card-grid" part="cardGrid" data-element="cardGrid"><slot name="card-grid" @slotchange=${this._syncSlot}></slot></div>
        </div>
    `;
  }
}

// The registry is global — the authored and generated copies share a tag;
// whichever module loads first wins.
if (!customElements.get(TAG)) customElements.define(TAG, PageProductResults);
