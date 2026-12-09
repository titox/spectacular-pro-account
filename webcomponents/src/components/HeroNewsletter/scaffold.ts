// Generated. Do not edit — regenerate with `specs webcomponents`.
import { LitElement, html, css, unsafeCSS, nothing } from 'lit';
// @ts-ignore — vite resolves `?inline` to the stylesheet text
import styles0 from './host.css?inline';
import './light.css';
import { HeroNewsletterDefaults, type HeroNewsletterProps } from './contract';
import '../TextContentTitle/scaffold';
import '../FormNewsletter/scaffold';

const TAG = 'hero-newsletter';

export class HeroNewsletter extends LitElement {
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
    platform: { type: String },
  };

  declare platform: HeroNewsletterProps['platform'];

  constructor() {
    super();
    Object.assign(this, HeroNewsletterDefaults);
  }

  render() {
    return html`
        <text-content-title class="hero-newsletter__text-content-title" part="textContentTitle" data-element="textContentTitle" .subtitle=${"Subtitle"} .title=${"Title"} .align=${"center"}></text-content-title>
        <form-newsletter class="hero-newsletter__form-newsletter" part="formNewsletter" data-element="formNewsletter"></form-newsletter>
    `;
  }
}

// The registry is global — the authored and generated copies share a tag;
// whichever module loads first wins.
if (!customElements.get(TAG)) customElements.define(TAG, HeroNewsletter);
