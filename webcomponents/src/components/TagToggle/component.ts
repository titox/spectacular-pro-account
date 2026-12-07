// Hand-written entry point: emit uses this file in place of scaffold.ts.
// The emit draws the "on" look for every state and always draws the check box. This version
// shows the check only when on and styles the "off" look from the state.
import { LitElement, html, css, unsafeCSS, nothing } from 'lit';
// @ts-ignore — vite resolves `?inline` to the stylesheet text
import styles0 from './host.css?inline';
import './light.css';
import { TagToggleDefaults, type TagToggleProps } from './contract';
import { glyphStyle, glyphUrlFor } from '../../_runtime';

const TAG = 'tag-toggle';

export class TagToggle extends LitElement {
  static styles = [
    css`@layer specs { :host { display: block; } }`,
    unsafeCSS(styles0),
    css`@layer specs {
      :host([state="off" i]) { background: #F5F5F5FF; }
      :host([state="off" i]) .tag-toggle__title { color: #757575FF; }
    }`,
  ];

  static properties = {
    state: { type: String, reflect: true },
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
    const on = String(this.state).toLowerCase() === 'on';
    return html`
        ${on ? html`<span class="tag-toggle__check" data-element="check" style=${glyphStyle(glyphUrlFor(this.icon ?? 'check'))} aria-hidden="true"></span>` : nothing}
        <span class="tag-toggle__title" part="title" data-element="title">${this.label}</span>
    `;
  }
}

if (!customElements.get(TAG)) customElements.define(TAG, TagToggle);
