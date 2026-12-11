// Override of the generated scaffold: every Figma frame is named "Block", so the emit gave them
// one class and one row layout, turned the hidden Search icon into a Search field and left the
// chat list slot empty. Extra classes and the five Figma chat rows restore it.
import { LitElement, html, css, unsafeCSS, nothing } from 'lit';
// @ts-ignore — vite resolves `?inline` to the stylesheet text
import styles0 from './host.css?inline';
import './light.css';
// @ts-ignore
import overrides from './overrides.css?inline';
import { type AiSidebarProps } from './contract';
import { glyphStyle, glyphUrl } from '../../_runtime';
import '../Search/scaffold';
import '../Avatar/component';

const TAG = 'ai-sidebar';

export class AiSidebar extends LitElement {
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
        <div class="ai-sidebar__block ai-sidebar__top" part="block" data-element="block">
          <div class="ai-sidebar__block ai-sidebar__header" part="block" data-element="block">
            <span class="ai-sidebar__menu" data-element="menu" style=${glyphStyle(glyphUrl("menu"))} aria-hidden="true"></span>
            <span class="ai-sidebar__flippy-chats" part="flippyChats" data-element="flippyChats">Flippy chats</span>
            <span class="ai-sidebar__message-circle" data-element="messageCircle" style=${glyphStyle(glyphUrl("message-circle"))} aria-hidden="true"></span>
            <span class="ai-sidebar__plus-circle" data-element="plusCircle" style=${glyphStyle(glyphUrl("plus-circle"))} aria-hidden="true"></span>
          </div>
          <search-el class="ai-sidebar__search" part="search" data-element="search" .value=${"Search"} .state=${"default"} .valueType=${"placeholder"}></search-el>
          <div class="ai-sidebar__block ai-sidebar__chats-group" part="block" data-element="block">
            <div class="ai-sidebar__block ai-sidebar__chats-heading" part="block" data-element="block">
              <span class="ai-sidebar__chats" part="chats" data-element="chats">Chats</span>
            </div>
            <div class="ai-sidebar__block ai-sidebar__chat-list" part="block" data-element="block">
              <span class="ai-sidebar__chat-item" part="chatItem" data-element="chatItem" data-active>Analog Clock React app</span>
              <span class="ai-sidebar__chat-item" part="chatItem" data-element="chatItem">Simple Design System</span>
              <span class="ai-sidebar__chat-item" part="chatItem" data-element="chatItem">Figma variable planning</span>
              <span class="ai-sidebar__chat-item" part="chatItem" data-element="chatItem">OKCLH token algorithm</span>
              <span class="ai-sidebar__chat-item" part="chatItem" data-element="chatItem">Component naming advice</span>
            </div>
          </div>
        </div>
        <div class="ai-sidebar__block ai-sidebar__footer" part="block" data-element="block">
          <avatar-el class="ai-sidebar__avatar" part="avatar" data-element="avatar" .initials=${"F"} .type=${"image"} .size=${"small"} .shape=${"circle"}></avatar-el>
          <span class="ai-sidebar__flippy-figma-com" part="flippyFigmaCom" data-element="flippyFigmaCom">flippy@figma.com</span>
        </div>
    `;
  }
}

// The registry is global — the authored and generated copies share a tag;
// whichever module loads first wins.
if (!customElements.get(TAG)) customElements.define(TAG, AiSidebar);
