// Generated. Do not edit — regenerate with `specs webcomponents`.
import { LitElement, html, css, unsafeCSS, nothing } from 'lit';
// @ts-ignore — vite resolves `?inline` to the stylesheet text
import styles0 from './host.css?inline';
import './light.css';
import { HeaderDefaults, type HeaderProps } from './contract';
import { glyphStyle, glyphUrl } from '../../_runtime';
import '../IconButton/scaffold';
import '../NavigationPillList/scaffold';
import '../HeaderAuth/scaffold';

const TAG = 'header-el';

export class Header extends LitElement {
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
    state: { type: String },
  };

  declare platform: HeaderProps['platform'];
  declare state: HeaderProps['state'];

  constructor() {
    super();
    Object.assign(this, HeaderDefaults);
  }

  render() {
    return html`
        <div class="header__block" part="block" data-element="block">
          ${this.platform === "mobile" ? html`
            <div class="header__figma" part="figma" data-element="figma">
              <span class="header__icon" data-element="icon" style=${glyphStyle(glyphUrl("icon"))} aria-hidden="true"></span>
            </div>
          ` : nothing}
          ${!(this.platform === "mobile") ? html`
            <icon-button class="header__icon-button" part="iconButton" data-element="iconButton" .icon=${"x16"} .variant=${"neutral"} .state=${"default"} .size=${"medium"}></icon-button>
          ` : nothing}
          <icon-button class="header__icon-button" part="iconButton" data-element="iconButton" .icon=${this.platform === "mobile" && this.state === "open" ? "x" : (this.platform === "mobile" ? "menu" : ("x16"))} .variant=${this.platform === "mobile" ? "subtle" : ("neutral")} .state=${"default"} .size=${this.platform === "mobile" && this.state === "open" ? "medium" : (this.platform === "mobile" ? "small" : ("medium"))}></icon-button>
          ${!(this.platform === "mobile") ? html`
            <div class="header__figma" part="figma" data-element="figma">
              <span class="header__icon" data-element="icon" style=${glyphStyle(glyphUrl("icon"))} aria-hidden="true"></span>
            </div>
          ` : nothing}
        </div>
        <navigation-pill-list class="header__navigation-pill-list" part="navigationPillList" data-element="navigationPillList" .link5=${true} .link3=${true} .link2=${true} .link6=${true} .link4=${true} .link1=${true} .link7=${true} .direction=${this.platform === "mobile" && this.state === "open" ? "column" : ("row")}></navigation-pill-list>
        ${this.platform === "mobile" ? html`
          <icon-button class="header__icon-button" part="iconButton" data-element="iconButton" .icon=${this.state === "open" ? "x" : ("menu")} .variant=${"subtle"} .state=${"default"} .size=${this.state === "open" ? "medium" : ("small")}></icon-button>
        ` : nothing}
        ${this.platform === "mobile" ? html`
          <span class="header__menu" data-element="menu" style=${glyphStyle(glyphUrl("menu"))} aria-hidden="true"></span>
        ` : nothing}
        <header-auth class="header__header-auth" part="headerAuth" data-element="headerAuth" .state=${"logged out"}></header-auth>
    `;
  }
}

// The registry is global — the authored and generated copies share a tag;
// whichever module loads first wins.
if (!customElements.get(TAG)) customElements.define(TAG, Header);
