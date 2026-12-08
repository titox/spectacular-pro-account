// Override of the generated scaffold: card fidelity fixes (see overrides.css).
import { LitElement, html, css, unsafeCSS, nothing } from 'lit';
// @ts-ignore — vite resolves `?inline` to the stylesheet text
import styles0 from './host.css?inline';
import './light.css';
// @ts-ignore
import overrides from './overrides.css?inline';
import { type TestimonialCardProps } from './contract';
import '../TextHeading/scaffold';
import '../AvatarBlock/component';

const TAG = 'testimonial-card';

export class TestimonialCard extends LitElement {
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
        <text-heading class="testimonial-card__text-heading" part="textHeading" data-element="textHeading" .text=${"“Quote”"}></text-heading>
        <avatar-block class="testimonial-card__avatar-block" part="avatarBlock" data-element="avatarBlock" .description=${"Description"} .title=${"Title"}></avatar-block>
    `;
  }
}

// The registry is global — the authored and generated copies share a tag;
// whichever module loads first wins.
if (!customElements.get(TAG)) customElements.define(TAG, TestimonialCard);
