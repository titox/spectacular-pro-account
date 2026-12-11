// Generated. Do not edit — regenerate with `specs webcomponents`.
import { LitElement, html, css, unsafeCSS, nothing } from 'lit';
// @ts-ignore — vite resolves `?inline` to the stylesheet text
import styles0 from './host.css?inline';
import './light.css';
import { AiChatBoxDefaults, type AiChatBoxProps } from './contract';
import '../IconButton/scaffold';

const TAG = 'ai-chat-box';

export class AiChatBox extends LitElement {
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
    state: { type: String },
  };

  declare state: AiChatBoxProps['state'];

  constructor() {
    super();
    Object.assign(this, AiChatBoxDefaults);
  }

  render() {
    return html`
        <span class="ai-chat-box__what-would-you-like-to-know" part="whatWouldYouLikeToKnow" data-element="whatWouldYouLikeToKnow">What would you like to know?</span>
        <div class="ai-chat-box__block" part="block" data-element="block">
          <div class="ai-chat-box__block" part="block" data-element="block">
            <icon-button class="ai-chat-box__icon-button" part="iconButton" data-element="iconButton" .icon=${"arrowUp"} .variant=${"primary"} .state=${this.state === "active" ? "default" : ("disabled")} .size=${"small"}></icon-button>
            <icon-button class="ai-chat-box__icon-button" part="iconButton" data-element="iconButton" .icon=${"arrowUp"} .variant=${"primary"} .state=${this.state === "active" ? "default" : ("disabled")} .size=${"small"}></icon-button>
            <icon-button class="ai-chat-box__icon-button" part="iconButton" data-element="iconButton" .icon=${"arrowUp"} .variant=${"primary"} .state=${this.state === "active" ? "default" : ("disabled")} .size=${"small"}></icon-button>
          </div>
          <icon-button class="ai-chat-box__icon-button" part="iconButton" data-element="iconButton" .icon=${"arrowUp"} .variant=${"primary"} .state=${this.state === "active" ? "default" : ("disabled")} .size=${"small"}></icon-button>
        </div>
    `;
  }
}

// The registry is global — the authored and generated copies share a tag;
// whichever module loads first wins.
if (!customElements.get(TAG)) customElements.define(TAG, AiChatBox);
