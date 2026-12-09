// Generated. Do not edit — regenerate with `specs webcomponents`.
import { LitElement, html, css, unsafeCSS, nothing } from 'lit';
// @ts-ignore — vite resolves `?inline` to the stylesheet text
import styles0 from './host.css?inline';
import './light.css';
import { AccordionItemDefaults, type AccordionItemProps } from './contract';
import { glyphStyle, glyphUrl } from '../../_runtime';

const TAG = 'accordion-item';

export class AccordionItem extends LitElement {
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
    title: { type: String },
    content: { type: String },
  };

  declare state: AccordionItemProps['state'];
  declare title: AccordionItemProps['title'];
  declare content: AccordionItemProps['content'];

  constructor() {
    super();
    Object.assign(this, AccordionItemDefaults);
  }

  render() {
    return html`
        <div class="accordion-item__accordion-title" part="accordionTitle" data-element="accordionTitle">
          <span class="accordion-item__title" part="title" data-element="title">${this.title}</span>
          ${this.state === "open" ? html`
            <span class="accordion-item__chevron-up" data-element="chevronUp" style=${glyphStyle(glyphUrl("chevron-up"))} aria-hidden="true"></span>
          ` : nothing}
          <span class="accordion-item__chevron-down" data-element="chevronDown" style=${glyphStyle(glyphUrl("chevron-down"))} aria-hidden="true"></span>
        </div>
        ${this.state === "open" ? html`
          <div class="accordion-item__accordion-content" part="accordionContent" data-element="accordionContent">
            <span class="accordion-item__body" part="body" data-element="body">${this.content}</span>
          </div>
        ` : nothing}
    `;
  }
}

// The registry is global — the authored and generated copies share a tag;
// whichever module loads first wins.
if (!customElements.get(TAG)) customElements.define(TAG, AccordionItem);
