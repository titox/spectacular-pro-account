// Override of the generated scaffold: card fidelity fixes (see overrides.css).
import { LitElement, html, css, unsafeCSS, nothing } from 'lit';
// @ts-ignore — vite resolves `?inline` to the stylesheet text
import styles0 from './host.css?inline';
import './light.css';
// @ts-ignore
import overrides from './overrides.css?inline';
import { PricingCardDefaults, type PricingCardProps } from './contract';
import '../TextHeading/scaffold';
import '../TextPrice/scaffold';
import '../TextList/scaffold';
import '../TextListItem/scaffold';
import '../Button/component';

const TAG = 'pricing-card';

export class PricingCard extends LitElement {
  // The shadow root contains a real interactive element; delegating focus
  // makes the host a real tab stop and keeps `:host(:focus-visible)`
  // matching, so the stylesheet needs no knowledge of the inner element.
  static shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };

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
    device: { type: String, reflect: true },
    variant: { type: String, reflect: true },
  };

  declare device: PricingCardProps['device'];
  declare variant: PricingCardProps['variant'];

  constructor() {
    super();
    Object.assign(this, PricingCardDefaults);
  }

  render() {
    return html`
        <div class="pricing-card__top" part="top" data-element="top">
          ${!(this.device === "mobile") ? html`
            <text-heading class="pricing-card__text-heading" part="textHeading" data-element="textHeading" .text=${"Title"}></text-heading>
          ` : nothing}
          ${!(this.device === "mobile") ? html`
            <text-price class="pricing-card__text-price" part="textPrice" data-element="textPrice" .price=${"50"} .currency=${"$"} .label=${"/ mo"} .size=${"large"}></text-price>
          ` : nothing}
          ${this.device === "mobile" ? html`
            <div class="pricing-card__title" part="title" data-element="title">
              <text-heading class="pricing-card__text-heading" part="textHeading" data-element="textHeading" .text=${"Title"}></text-heading>
              <text-price class="pricing-card__text-price" part="textPrice" data-element="textPrice" .price=${"50"} .currency=${"$"} .label=${"/ mo"} .size=${"small"}></text-price>
            </div>
          ` : nothing}
          <text-list class="pricing-card__text-list" part="textList" data-element="textList" .hasTitle=${false} .density=${this.device === "mobile" ? "tight" : ("default")}>
            <text-list-item slot="slot" text="List item" style="flex-shrink: 0"></text-list-item>
            <text-list-item slot="slot" text="List item" style="flex-shrink: 0"></text-list-item>
            <text-list-item slot="slot" text="List item" style="flex-shrink: 0"></text-list-item>
            <text-list-item slot="slot" text="List item" style="flex-shrink: 0"></text-list-item>
            <text-list-item slot="slot" text="List item" style="flex-shrink: 0"></text-list-item>
          </text-list>
        </div>
        <button-el class="pricing-card__button" part="button" data-element="button" .label=${"Button"} .variant=${this.variant === "brand" ? "neutral" : ("primary")} .state=${"default"} .size=${"medium"}></button-el>
    `;
  }
}

// The registry is global — the authored and generated copies share a tag;
// whichever module loads first wins.
if (!customElements.get(TAG)) customElements.define(TAG, PricingCard);
