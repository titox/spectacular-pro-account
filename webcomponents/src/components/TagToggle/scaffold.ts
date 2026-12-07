// Generated. Do not edit — regenerate with `specs webcomponents`.
import { LitElement, html, css, unsafeCSS, nothing } from 'lit';
// @ts-ignore — vite resolves `?inline` to the stylesheet text
import styles0 from './host.css?inline';
import './light.css';
import { TagToggleDefaults, type TagToggleProps } from './contract';
import { glyphStyle, glyphUrlFor } from '../../_runtime';

const TAG = 'tag-toggle';

export class TagToggle extends LitElement {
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
    icon: { type: String },
    label: { type: String },
  };

  declare state: TagToggleProps['state'];
  declare icon: TagToggleProps['icon'];
  declare label: TagToggleProps['label'];

  constructor() {
    super();
    Object.assign(this, TagToggleDefaults);
  }

  render() {
    return html`
        ${this.icon != null ? html`
          <span class="tag-toggle__check" data-element="check" style=${glyphStyle(glyphUrlFor(this.icon))} aria-hidden="true"></span>
        ` : nothing}
        <span class="tag-toggle__title" part="title" data-element="title">${this.label}</span>
    `;
  }
}

// The registry is global — the authored and generated copies share a tag;
// whichever module loads first wins.
if (!customElements.get(TAG)) customElements.define(TAG, TagToggle);
