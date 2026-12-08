// Override of the generated scaffold: card fidelity fixes (see overrides.css).
import { LitElement, html, css, unsafeCSS, nothing } from 'lit';
// @ts-ignore — vite resolves `?inline` to the stylesheet text
import styles0 from './host.css?inline';
import './light.css';
// @ts-ignore
import overrides from './overrides.css?inline';
import { type AvatarBlockProps } from './contract';
import '../Avatar/component';

const TAG = 'avatar-block';

export class AvatarBlock extends LitElement {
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
    title: { type: String },
    description: { type: String },
  };

  declare title: AvatarBlockProps['title'];
  declare description: AvatarBlockProps['description'];

  render() {
    return html`
        <avatar-el class="avatar-block__avatar" part="avatar" data-element="avatar" .initials=${"F"} .type=${"image"} .size=${"large"} .shape=${"circle"}></avatar-el>
        <div class="avatar-block__info" part="info" data-element="info">
          <span class="avatar-block__title" part="title" data-element="title">${this.title}</span>
          <span class="avatar-block__description" part="description" data-element="description">${this.description}</span>
        </div>
    `;
  }
}

// The registry is global — the authored and generated copies share a tag;
// whichever module loads first wins.
if (!customElements.get(TAG)) customElements.define(TAG, AvatarBlock);
