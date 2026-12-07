// Hand-written entry point: emit uses this file in place of scaffold.ts.
// The emitted dialog hard-codes its body and has no place for content. This version forwards the
// body's two slots (slot for card, layer for sheet) and takes the body type as a property.
import { LitElement, html, css, unsafeCSS } from 'lit';
// @ts-ignore — vite resolves `?inline` to the stylesheet text
import styles0 from './host.css?inline';
import './light.css';
import '../DialogBody/scaffold';

const TAG = 'dialog-el';

export class Dialog extends LitElement {
  static styles = [
    css`@layer specs { :host { display: block; } }`,
    unsafeCSS(styles0),
  ];

  static properties = {
    bodyType: { type: String, attribute: 'body-type' },
  };

  declare bodyType: 'card' | 'sheet';

  constructor() {
    super();
    this.bodyType = 'card';
  }

  render() {
    return html`
        <dialog-body class="dialog__dialog-body" part="dialogBody" data-element="dialogBody" .dismissible=${true} .type=${this.bodyType}>
          <slot name="slot" slot="slot"></slot>
          <slot name="layer" slot="layer"></slot>
        </dialog-body>
    `;
  }
}

if (!customElements.get(TAG)) customElements.define(TAG, Dialog);
