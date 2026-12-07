// Hand-written entry point: emit uses this file in place of scaffold.ts.
// Puts the dialog text and button labels that the emit drops (slot content) into the dialog slots.
import '../../components/ButtonGroup/component';
import '../../components/Dialog/component';
import { LitElement, html, css, unsafeCSS, nothing } from 'lit';
// @ts-ignore — vite resolves `?inline` to the stylesheet text
import styles0 from './host.css?inline';
import './light.css';
import { type DialogUpgradeDesktopDarkProps } from './contract';
import '../../components/PageProductResults/scaffold';

const TAG = 'dialog-upgrade-desktop-dark';

export class DialogUpgradeDesktopDark extends LitElement {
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
    this.setAttribute('data-theme-responsive', 'tablet');
    this.setAttribute('data-theme-color', 'sds-dark');
  }

  render() {
    return html`
        <page-product-results class="dialog-upgrade-desktop-dark__page-product-results" part="pageProductResults" data-element="pageProductResults" .platform=${"desktop"}></page-product-results>
        <dialog-el class="dialog-upgrade-desktop-dark__dialog" part="dialog" data-element="dialog" .bodyType=${"card"}>
          <div slot="slot" class="dialog-text">
            <div class="dialog-text__group">
              <p class="dialog-text__heading">Would you like to upgrade?</p>
              <p class="dialog-text__body">We just released version 3.0 of the Simple Design System, would you like to update?</p>
              <p class="dialog-text__body">If you’d prefer to wait, automatic updates are scheduled for 23:00 on the last Wednesday of every month.</p>
            </div>
            <button-group align="end" start-variant="neutral" .buttonStart=${true} .buttonEnd=${true} start-label="View planned updates" end-label="Update to version 3.0"></button-group>
          </div>
        </dialog-el>
    `;
  }
}

// The registry is global — the authored and generated copies share a tag;
// whichever module loads first wins.
if (!customElements.get(TAG)) customElements.define(TAG, DialogUpgradeDesktopDark);
