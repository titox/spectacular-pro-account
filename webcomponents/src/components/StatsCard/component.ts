// Override of the generated scaffold: card fidelity fixes (see overrides.css).
import { LitElement, html, css, unsafeCSS, nothing } from 'lit';
// @ts-ignore — vite resolves `?inline` to the stylesheet text
import styles0 from './host.css?inline';
import './light.css';
// @ts-ignore
import overrides from './overrides.css?inline';
import { type StatsCardProps } from './contract';
import { glyphStyle, glyphUrlFor } from '../../_runtime';
import '../TextHeading/scaffold';
import '../Text/scaffold';

const TAG = 'stats-card';

export class StatsCard extends LitElement {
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
    icon: { type: String },
  };

  declare icon: StatsCardProps['icon'];

  render() {
    return html`
        <span class="stats-card__clock" data-element="clock" style=${glyphStyle(glyphUrlFor(this.icon))} aria-hidden="true"></span>
        <div class="stats-card__review-body" part="reviewBody" data-element="reviewBody">
          <text-heading class="stats-card__text-heading" part="textHeading" data-element="textHeading" .text=${"100"}></text-heading>
          <text-el class="stats-card__text" part="text" data-element="text" .text=${"Body text"}></text-el>
        </div>
    `;
  }
}

// The registry is global — the authored and generated copies share a tag;
// whichever module loads first wins.
if (!customElements.get(TAG)) customElements.define(TAG, StatsCard);
