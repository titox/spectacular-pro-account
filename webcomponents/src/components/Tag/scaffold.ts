// Generated. Do not edit — regenerate with `specs webcomponents`.
import { LitElement, html, css, unsafeCSS, nothing } from 'lit';
// @ts-ignore — vite resolves `?inline` to the stylesheet text
import styles0 from './host.css?inline';
import './light.css';
import { TagDefaults, type TagProps } from './contract';
import { glyphStyle, glyphUrl } from '../../_runtime';

const TAG = 'tag-el';

export class Tag extends LitElement {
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
    scheme: { type: String, reflect: true },
    state: { type: String },
    variant: { type: String, reflect: true },
    removable: { type: Boolean },
    label: { type: String },
  };

  declare scheme: TagProps['scheme'];
  declare state: TagProps['state'];
  declare variant: TagProps['variant'];
  declare removable: TagProps['removable'];
  declare label: TagProps['label'];

  constructor() {
    super();
    Object.assign(this, TagDefaults);
  }

  render() {
    return html`
        <span class="tag__tag" part="tag" data-element="tag">${this.label}</span>
        ${this.removable ? html`
          <span class="tag__container" data-element="container" style=${glyphStyle(glyphUrl("x"))} aria-hidden="true"></span>
        ` : nothing}
    `;
  }
}

// The registry is global — the authored and generated copies share a tag;
// whichever module loads first wins.
if (!customElements.get(TAG)) customElements.define(TAG, Tag);
