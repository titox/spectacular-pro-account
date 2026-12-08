// Override of the generated scaffold: card fidelity fixes (see overrides.css).
import { LitElement, html, css, unsafeCSS, nothing } from 'lit';
// @ts-ignore — vite resolves `?inline` to the stylesheet text
import styles0 from './host.css?inline';
import './light.css';
// @ts-ignore
import overrides from './overrides.css?inline';
import { HeroFormDefaults, type HeroFormProps } from './contract';
import '../TextContentTitle/scaffold';
import '../FormContact/component';

const TAG = 'hero-form';

export class HeroForm extends LitElement {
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
    platform: { type: String, reflect: true },
  };

  declare platform: HeroFormProps['platform'];

  constructor() {
    super();
    Object.assign(this, HeroFormDefaults);
  }

  render() {
    return html`
        <text-content-title class="hero-form__text-content-title" part="textContentTitle" data-element="textContentTitle" .subtitle=${"Subtitle"} .title=${"Title"} .align=${"center"}></text-content-title>
        <form-contact class="hero-form__form-contact" part="formContact" data-element="formContact"></form-contact>
    `;
  }
}

// The registry is global — the authored and generated copies share a tag;
// whichever module loads first wins.
if (!customElements.get(TAG)) customElements.define(TAG, HeroForm);
