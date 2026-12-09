// Override of the generated scaffold: the emit leaves the page list empty; Figma shows pages 1, 2, 3, a gap, 67 and 68.
import { LitElement, html, css, unsafeCSS, nothing } from 'lit';
// @ts-ignore — vite resolves `?inline` to the stylesheet text
import styles0 from './host.css?inline';
import './light.css';
// @ts-ignore
import overrides from './overrides.css?inline';
import { type PaginationProps } from './contract';
import '../PaginationPrevious/scaffold';
import '../PaginationList/scaffold';
import '../PaginationPage/component';
import '../PaginationGap/scaffold';
import '../PaginationNext/scaffold';

const TAG = 'pagination-el';

export class Pagination extends LitElement {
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

  render() {
    return html`
        <pagination-previous class="pagination__pagination-previous" part="paginationPrevious" data-element="paginationPrevious" .state=${"disabled"}></pagination-previous>
        <pagination-list class="pagination__pagination-list" part="paginationList" data-element="paginationList">
          <pagination-page slot="slot" number="1" state="current" style="flex-shrink: 0"></pagination-page>
          <pagination-page slot="slot" number="2" state="default" style="flex-shrink: 0"></pagination-page>
          <pagination-page slot="slot" number="3" state="default" style="flex-shrink: 0"></pagination-page>
          <pagination-gap slot="slot" style="flex-shrink: 0"></pagination-gap>
          <pagination-page slot="slot" number="67" state="default" style="flex-shrink: 0"></pagination-page>
          <pagination-page slot="slot" number="68" state="default" style="flex-shrink: 0"></pagination-page>
        </pagination-list>
        <pagination-next class="pagination__pagination-next" part="paginationNext" data-element="paginationNext" .state=${"default"}></pagination-next>
    `;
  }
}

// The registry is global — the authored and generated copies share a tag;
// whichever module loads first wins.
if (!customElements.get(TAG)) customElements.define(TAG, Pagination);
