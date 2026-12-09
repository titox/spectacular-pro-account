// Generated. Do not edit — regenerate with `specs webcomponents`.
import { LitElement, html, css, unsafeCSS, nothing } from 'lit';
// @ts-ignore — vite resolves `?inline` to the stylesheet text
import styles0 from './host.css?inline';
import './light.css';
import { HeroActionsDefaults, type HeroActionsProps } from './contract';
import '../TextContentTitle/scaffold';
import '../ButtonGroup/component';

const TAG = 'hero-actions';

export class HeroActions extends LitElement {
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
  ];

  static properties = {
    platform: { type: String, reflect: true },
  };

  declare platform: HeroActionsProps['platform'];

  constructor() {
    super();
    Object.assign(this, HeroActionsDefaults);
  }

  render() {
    return html`
        <text-content-title class="hero-actions__text-content-title" part="textContentTitle" data-element="textContentTitle" .subtitle=${"Subtitle"} .title=${"Title"} .align=${"center"}></text-content-title>
        <button-group class="hero-actions__button-group" part="buttonGroup" data-element="buttonGroup" .buttonEnd=${true} .buttonStart=${true} .align=${"justify"}></button-group>
    `;
  }
}

// The registry is global — the authored and generated copies share a tag;
// whichever module loads first wins.
if (!customElements.get(TAG)) customElements.define(TAG, HeroActions);
