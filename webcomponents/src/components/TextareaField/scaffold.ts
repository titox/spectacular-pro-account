// Generated. Do not edit — regenerate with `specs webcomponents`.
import { LitElement, html, css, unsafeCSS, nothing } from 'lit';
// @ts-ignore — vite resolves `?inline` to the stylesheet text
import styles0 from './host.css?inline';
import './light.css';
import { TextareaFieldDefaults, type TextareaFieldProps } from './contract';
import { glyphStyle, glyphUrl } from '../../_runtime';

const TAG = 'textarea-field';

export class TextareaField extends LitElement {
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
    valueType: { type: String, attribute: 'value-type' },
    label: { type: String },
    error: { type: String },
    description: { type: String },
    value: { type: String },
  };

  declare state: TextareaFieldProps['state'];
  declare valueType: TextareaFieldProps['valueType'];
  declare label: TextareaFieldProps['label'];
  declare error: TextareaFieldProps['error'];
  declare description: TextareaFieldProps['description'];
  declare value: TextareaFieldProps['value'];

  constructor() {
    super();
    Object.assign(this, TextareaFieldDefaults);
  }

  willUpdate() {
    this.setAttribute('data-element', 'root');
    { const v = this.state === "disabled" ? 'true' : null; if (v == null || v === false) this.removeAttribute('aria-disabled'); else this.setAttribute('aria-disabled', v === true ? '' : String(v)); }
    { const v = this.state === "error" ? 'true' : null; if (v == null || v === false) this.removeAttribute('aria-invalid'); else this.setAttribute('aria-invalid', v === true ? '' : String(v)); }
  }


  /** The text this component renders for a part concept — the provider half
   * of the cross-shadow part fallback (see /roles/). */
  partText(concept: string): string | undefined {
    switch (concept) {
      case 'label': return this.label == null ? undefined : String(this.label);
      case 'description': return this.description == null ? undefined : String(this.description);
      case 'errormessage': return this.error == null ? undefined : String(this.error);
      default: return undefined;
    }
  }

  render() {
    return html`
        ${this.label != null ? html`
          <label
            class="textarea-field__label"
            part="label"
            data-element="label"
            id="label-role-id"
          >${this.state === "focus" ? "Label" : (this.state === "hover" ? "Label" : (this.label))}</label>
        ` : nothing}
        ${this.description != null ? html`
          <span
            class="textarea-field__description"
            part="description"
            data-element="description"
            id="description-role-id"
          >${this.state === "focus" ? "Description" : (this.state === "hover" ? "Description" : (this.description))}</span>
        ` : nothing}
        <div class="textarea-field__textarea" part="textarea" data-element="textarea">
          <span class="textarea-field__value" part="value" data-element="value">${this.state === "focus" ? "Value" : (this.state === "hover" ? "Value" : (this.value))}</span>
          <span class="textarea-field__drag" data-element="drag" style=${glyphStyle(glyphUrl("drag"))} aria-hidden="true"></span>
        </div>
        ${this.error != null ? html`
          <span
            class="textarea-field__hint"
            part="hint"
            data-element="hint"
            id="hint-role-id"
          >${this.state === "focus" ? "Hint" : (this.state === "hover" ? "Hint" : (this.error))}</span>
        ` : nothing}
    `;
  }
}

// The registry is global — the authored and generated copies share a tag;
// whichever module loads first wins.
if (!customElements.get(TAG)) customElements.define(TAG, TextareaField);
