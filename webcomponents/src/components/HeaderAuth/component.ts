// Override of the generated scaffold: the emit draws two identical Register buttons in every state;
// Figma shows Sign in and Register when logged out, and only the avatar and chevron when logged in.
import { LitElement, html, css, unsafeCSS, nothing } from 'lit';
// @ts-ignore — vite resolves `?inline` to the stylesheet text
import styles0 from './host.css?inline';
import './light.css';
// @ts-ignore
import overrides from './overrides.css?inline';
import { HeaderAuthDefaults, type HeaderAuthProps } from './contract';
import { glyphStyle, glyphUrl } from '../../_runtime';
import '../Avatar/component';
import '../Button/component';

const TAG = 'header-auth';

export class HeaderAuth extends LitElement {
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
    state: { type: String, reflect: true },
  };

  declare state: HeaderAuthProps['state'];

  constructor() {
    super();
    Object.assign(this, HeaderAuthDefaults);
  }

  render() {
    return html`
        ${(this.state === "logged in" || this.state === "logged in - hover") ? html`
          <avatar-el class="header-auth__avatar" part="avatar" data-element="avatar" .initials=${"F"} .type=${"image"} .size=${"large"} .shape=${"circle"}></avatar-el>
        ` : nothing}
        ${(this.state === "logged in" || this.state === "logged in - hover") ? html`
          <span class="header-auth__chevron-down" data-element="chevronDown" style=${glyphStyle(glyphUrl("chevron-down"))} aria-hidden="true"></span>
        ` : nothing}
        ${this.state === "logged out" ? html`
          <button-el class="header-auth__button" part="button" data-element="button" .label=${"Sign in"} .variant=${"neutral"} .state=${"default"} .size=${"small"}></button-el>
          <button-el class="header-auth__button" part="button" data-element="button" .label=${"Register"} .variant=${"primary"} .state=${"default"} .size=${"small"}></button-el>
        ` : nothing}
    `;
  }
}

// The registry is global — the authored and generated copies share a tag;
// whichever module loads first wins.
if (!customElements.get(TAG)) customElements.define(TAG, HeaderAuth);
