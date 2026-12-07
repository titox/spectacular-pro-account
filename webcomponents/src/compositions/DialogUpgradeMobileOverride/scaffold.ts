// Generated. Do not edit — regenerate with `specs webcomponents`.
import { LitElement, html, css, unsafeCSS, nothing } from 'lit';
// @ts-ignore — vite resolves `?inline` to the stylesheet text
import styles0 from './host.css?inline';
import './light.css';
import { type DialogUpgradeMobileOverrideProps } from './contract';
import '../../components/HeroForm/scaffold';
import '../../components/Dialog/scaffold';

const TAG = 'dialog-upgrade-mobile-override';

export class DialogUpgradeMobileOverride extends LitElement {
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

  render() {
    return html`
        <hero-form class="dialog-upgrade-mobile-override__hero-form" part="heroForm" data-element="heroForm" .platform=${"desktop"}></hero-form>
        <dialog-el class="dialog-upgrade-mobile-override__dialog" part="dialog" data-element="dialog"></dialog-el>
    `;
  }
}

// The registry is global — the authored and generated copies share a tag;
// whichever module loads first wins.
if (!customElements.get(TAG)) customElements.define(TAG, DialogUpgradeMobileOverride);
