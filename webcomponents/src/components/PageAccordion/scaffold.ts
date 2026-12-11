// Generated. Do not edit — regenerate with `specs webcomponents`.
import { LitElement, html, css, unsafeCSS, nothing } from 'lit';
// @ts-ignore — vite resolves `?inline` to the stylesheet text
import styles0 from './host.css?inline';
import './light.css';
import { PageAccordionDefaults, type PageAccordionProps } from './contract';
import '../TextContentHeading/component';
import '../Accordion/scaffold';

const TAG = 'page-accordion';

export class PageAccordion extends LitElement {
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

  declare platform: PageAccordionProps['platform'];

  constructor() {
    super();
    Object.assign(this, PageAccordionDefaults);
  }

  render() {
    return html`
        <text-content-heading class="page-accordion__text-content-heading" part="textContentHeading" data-element="textContentHeading" .subheading=${"Subheading"} .heading=${"Heading"} .align=${"center"}></text-content-heading>
        <accordion-el class="page-accordion__accordion" part="accordion" data-element="accordion"></accordion-el>
    `;
  }
}

// The registry is global — the authored and generated copies share a tag;
// whichever module loads first wins.
if (!customElements.get(TAG)) customElements.define(TAG, PageAccordion);
