// Hand-written entry point: emit uses this file in place of scaffold.ts.
// The emitted group renders nothing. This version forwards its slot, and shows the seven
// example toggles from Figma (first on) when no children are given.
import { LitElement, html, css, unsafeCSS } from 'lit';
// @ts-ignore — vite resolves `?inline` to the stylesheet text
import styles0 from './host.css?inline';
import './light.css';
import '../TagToggle/component';

const TAG = 'tag-toggle-group';

export class TagToggleGroup extends LitElement {
  static styles = [
    css`@layer specs { :host { display: block; } }`,
    unsafeCSS(styles0),
  ];

  render() {
    const hasChildren = this.querySelector(':scope > [slot="slot"], :scope > *') !== null;
    return html`${hasChildren
      ? html`<slot name="slot"></slot><slot></slot>`
      : Array.from({ length: 7 }, (_, i) => html`<tag-toggle state=${i === 0 ? 'on' : 'off'} label="Label"></tag-toggle>`)}`;
  }
}

if (!customElements.get(TAG)) customElements.define(TAG, TagToggleGroup);
