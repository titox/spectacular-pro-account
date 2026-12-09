// Generated. Do not edit — regenerate with `specs webcomponents`.
import { LitElement, html, css, unsafeCSS, nothing } from 'lit';
// @ts-ignore — vite resolves `?inline` to the stylesheet text
import styles0 from './host.css?inline';
import './light.css';
import { SelectFieldDefaults, type SelectFieldProps } from './contract';
import { glyphStyle, glyphUrl } from '../../_runtime';

const TAG = 'select-field';

export class SelectField extends LitElement {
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
    open: { type: Boolean },
    description: { type: String },
    value: { type: String },
  };

  declare state: SelectFieldProps['state'];
  declare valueType: SelectFieldProps['valueType'];
  declare label: SelectFieldProps['label'];
  declare error: SelectFieldProps['error'];
  declare open: SelectFieldProps['open'];
  declare description: SelectFieldProps['description'];
  declare value: SelectFieldProps['value'];

  constructor() {
    super();
    Object.assign(this, SelectFieldDefaults);
  }

  willUpdate() {
    this.setAttribute('data-element', 'root');
    { const v = this.state === "disabled" ? 'true' : null; if (v == null || v === false) this.removeAttribute('aria-disabled'); else this.setAttribute('aria-disabled', v === true ? '' : String(v)); }
    { const v = this.state === "error" ? 'true' : null; if (v == null || v === false) this.removeAttribute('aria-invalid'); else this.setAttribute('aria-invalid', v === true ? '' : String(v)); }
  }

  render() {
    return html`
        ${this.label != null ? html`
          <span class="select-field__label" part="label" data-element="label">${this.state === "focus" ? "Label" : (this.state === "hover" ? "Label" : (this.label))}</span>
        ` : nothing}
        ${this.description != null ? html`
          <span class="select-field__description" part="description" data-element="description">${this.state === "focus" ? "Description" : (this.state === "hover" ? "Description" : (this.description))}</span>
        ` : nothing}
        <div class="select-field__select" part="select" data-element="select">
          <span class="select-field__value" part="value" data-element="value">${this.state === "focus" ? "Value" : (this.state === "hover" ? "Value" : (this.value))}</span>
          <span class="select-field__chevron-down" data-element="chevronDown" style=${glyphStyle(glyphUrl("chevron-down"))} aria-hidden="true"></span>
          ${this.open ? html`
            <div class="select-field__options" part="options" data-element="options">
              <span class="select-field__hello-world" part="helloWorld" data-element="helloWorld">Hello World</span>
              <span class="select-field__text-option2" part="textOption2" data-element="textOption2">Option 2</span>
              <span class="select-field__text-option3" part="textOption3" data-element="textOption3">Option 3</span>
              <span class="select-field__text-option4" part="textOption4" data-element="textOption4">Option 4</span>
              <span class="select-field__text-option5" part="textOption5" data-element="textOption5">Option 5</span>
            </div>
          ` : nothing}
        </div>
        ${this.error != null && this.state === "error" ? html`
          <span class="select-field__error" part="error" data-element="error">${this.error}</span>
        ` : nothing}
    `;
  }
}

// The registry is global — the authored and generated copies share a tag;
// whichever module loads first wins.
if (!customElements.get(TAG)) customElements.define(TAG, SelectField);
