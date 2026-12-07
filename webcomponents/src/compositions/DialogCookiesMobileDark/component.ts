// Hand-written entry point: emit uses this file in place of scaffold.ts.
// Puts the dialog text and button labels that the emit drops (slot content) into the dialog slots.
import '../../components/ButtonGroup/component';
import '../../components/Dialog/component';
import { LitElement, html, css, unsafeCSS, nothing } from 'lit';
// @ts-ignore — vite resolves `?inline` to the stylesheet text
import styles0 from './host.css?inline';
import './light.css';
import { type DialogCookiesMobileDarkProps } from './contract';
import '../../components/PageProductResults/scaffold';

const TAG = 'dialog-cookies-mobile-dark';

export class DialogCookiesMobileDark extends LitElement {
  // The custom element IS the root: the stylesheet targets `:host`, so a
  // caller sizes and places this component by styling the element, as it
  // would any other. `block` is only a floor — a root with auto layout
  // overrides it from the sheet that follows. The floor sits in the same
  // `specs` layer as that sheet: an unlayered declaration would beat the
  // sheet's layered ones regardless of order.
  static styles = [
    css`@layer specs { :host { display: block; } }`,
    unsafeCSS(styles0),
    css`@layer specs {
      dialog-el { justify-content: flex-end; }
      .dialog-text { display: flex; flex-direction: column; gap: var(--size-space-600); width: 100%; }
      .dialog-text__group { display: flex; flex-direction: column; gap: var(--size-space-300); width: 100%; }
      .dialog-text__heading, .dialog-text__body { margin: 0; color: var(--color-text-default-default); }
      .dialog-text__heading { font: var(--heading); letter-spacing: var(--heading-letter-spacing); }
      .dialog-text__body { font: var(--body-base); }
      button-group { width: 100%; }
    }`,
  ];

  // The frame sets these variable modes in Figma; the emit does not carry them.
  connectedCallback() {
    super.connectedCallback();
    this.setAttribute('data-theme-responsive', 'mobile');
    this.setAttribute('data-theme-color', 'sds-dark');
  }

  render() {
    return html`
        <page-product-results class="dialog-cookies-mobile-dark__page-product-results" part="pageProductResults" data-element="pageProductResults" .platform=${"desktop"}></page-product-results>
        <dialog-el class="dialog-cookies-mobile-dark__dialog" part="dialog" data-element="dialog" .bodyType=${"sheet"}>
          <div slot="layer" class="dialog-text">
            <div class="dialog-text__group">
              <p class="dialog-text__heading">🍪 We use cookies!</p>
              <p class="dialog-text__body">We have a friendly cookie policy on our website. This means that we use cookies to enhance your browsing experience and provide personalized content.</p>
              <p class="dialog-text__body">Rest assured, your privacy is important to us, and we only use cookies for necessary purposes. Feel free to adjust your cookie settings to suit your preferences.</p>
            </div>
            <button-group align="stack" start-variant="neutral" .buttonStart=${true} .buttonEnd=${true} start-label="Reject cookie policy" end-label="Accept cookie policy"></button-group>
          </div>
        </dialog-el>
    `;
  }
}

// The registry is global — the authored and generated copies share a tag;
// whichever module loads first wins.
if (!customElements.get(TAG)) customElements.define(TAG, DialogCookiesMobileDark);
