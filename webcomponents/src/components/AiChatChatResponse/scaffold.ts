// Generated. Do not edit — regenerate with `specs webcomponents`.
import { LitElement, html, css, unsafeCSS, nothing } from 'lit';
// @ts-ignore — vite resolves `?inline` to the stylesheet text
import styles0 from './host.css?inline';
import './light.css';
import { type AiChatChatResponseProps } from './contract';
import { glyphStyle, glyphUrl } from '../../_runtime';

const TAG = 'ai-chat-chat-response';

export class AiChatChatResponse extends LitElement {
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
        <span class="ai-chat-chat-response__figma" data-element="figma" style=${glyphStyle(glyphUrl("figma"))} aria-hidden="true"></span>
        <span class="ai-chat-chat-response__sure-here-is-a-typescript-code-block-for-your-analog-clock-project-it-is-built-using-react-and-uses-the-local-time-for-london-england-as-standard-let-me-know-if-you-would-like-to-make-any-refinements-to-the-code" part="sureHereIsATypescriptCodeBlockForYourAnalogClockProjectItIsBuiltUsingReactAndUsesTheLocalTimeForLondonEnglandAsStandardLetMeKnowIfYouWouldLikeToMakeAnyRefinementsToTheCode" data-element="sureHereIsATypescriptCodeBlockForYourAnalogClockProjectItIsBuiltUsingReactAndUsesTheLocalTimeForLondonEnglandAsStandardLetMeKnowIfYouWouldLikeToMakeAnyRefinementsToTheCode">Sure. Here is a Typescript code block for your Analog Clock project. It is built using React, and uses the local time for London, England as standard. Let me know if you would like to make any refinements to the code.</span>
    `;
  }
}

// The registry is global — the authored and generated copies share a tag;
// whichever module loads first wins.
if (!customElements.get(TAG)) customElements.define(TAG, AiChatChatResponse);
