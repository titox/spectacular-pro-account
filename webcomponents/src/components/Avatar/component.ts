// Override of the generated scaffold: card fidelity fixes (see overrides.css).
import { LitElement, html, css, unsafeCSS, nothing } from 'lit';
// @ts-ignore — vite resolves `?inline` to the stylesheet text
import styles0 from './host.css?inline';
import './light.css';
// @ts-ignore
import overrides from './overrides.css?inline';
// @ts-ignore
import photo from '../../../../assets/images/avatar-photo.png';
import { AvatarDefaults, type AvatarProps } from './contract';

const TAG = 'avatar-el';

export class Avatar extends LitElement {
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
    css`:host { --avatar-photo: url(${unsafeCSS(photo)}); }`,
  ];

  static properties = {
    type: { type: String, reflect: true },
    size: { type: String, reflect: true },
    shape: { type: String, reflect: true },
    initials: { type: String },
  };

  declare type: AvatarProps['type'];
  declare size: AvatarProps['size'];
  declare shape: AvatarProps['shape'];
  declare initials: AvatarProps['initials'];

  constructor() {
    super();
    Object.assign(this, AvatarDefaults);
  }

  render() {
    return html`
        ${this.type === "initial" ? html`
          <span class="avatar__initials" part="initials" data-element="initials">${this.initials}</span>
        ` : nothing}
        <div class="avatar__shape" part="shape" data-element="shape">
        </div>
    `;
  }
}

// The registry is global — the authored and generated copies share a tag;
// whichever module loads first wins.
if (!customElements.get(TAG)) customElements.define(TAG, Avatar);
