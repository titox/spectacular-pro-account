// Override of the generated scaffold: heading line height (see overrides.css).
import { LitElement, html, css, unsafeCSS, nothing } from 'lit';
// @ts-ignore — vite resolves `?inline` to the stylesheet text
import styles0 from './host.css?inline';
import './light.css';
// @ts-ignore
import overrides from './overrides.css?inline';
import { TextContentHeadingDefaults, type TextContentHeadingProps } from './contract';

const TAG = 'text-content-heading';

export class TextContentHeading extends LitElement {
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
    align: { type: String, reflect: true },
    heading: { type: String },
    subheading: { type: String },
  };

  declare align: TextContentHeadingProps['align'];
  declare heading: TextContentHeadingProps['heading'];
  declare subheading: TextContentHeadingProps['subheading'];

  constructor() {
    super();
    Object.assign(this, TextContentHeadingDefaults);
  }

  render() {
    return html`
        <span class="text-content-heading__heading" part="heading" data-element="heading">${this.heading}</span>
        ${this.subheading != null ? html`
          <span class="text-content-heading__subheading" part="subheading" data-element="subheading">${this.subheading}</span>
        ` : nothing}
    `;
  }
}

// The registry is global — the authored and generated copies share a tag;
// whichever module loads first wins.
if (!customElements.get(TAG)) customElements.define(TAG, TextContentHeading);
