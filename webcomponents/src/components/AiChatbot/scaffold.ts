// Generated. Do not edit — regenerate with `specs webcomponents`.
import { LitElement, html, css, unsafeCSS, nothing } from 'lit';
// @ts-ignore — vite resolves `?inline` to the stylesheet text
import styles0 from './host.css?inline';
import './light.css';
import { AiChatbotDefaults, type AiChatbotProps } from './contract';

const TAG = 'ai-chatbot';

export class AiChatbot extends LitElement {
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
    device: { type: String, reflect: true },
  };

  declare device: AiChatbotProps['device'];

  constructor() {
    super();
    Object.assign(this, AiChatbotDefaults);
  }

  render() {
    return html`
        <div class="ai-chatbot__sidebar" part="sidebar" data-element="sidebar"><!-- instance: aiSidebar — placeholder until instance slots land --></div>
        <div class="ai-chatbot__block" part="block" data-element="block">
          <div class="ai-chatbot__conversation" part="conversation" data-element="conversation"><!-- instance: aiConversation — placeholder until instance slots land --></div>
          <div class="ai-chatbot__ai-chat-box" part="aiChatBox" data-element="aiChatBox"><!-- instance: aiChatBox — placeholder until instance slots land --></div>
        </div>
    `;
  }
}

// The registry is global — the authored and generated copies share a tag;
// whichever module loads first wins.
if (!customElements.get(TAG)) customElements.define(TAG, AiChatbot);
