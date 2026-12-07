// Generated. Do not edit — regenerate with `specs webcomponents`.
import { LitElement, html, css, unsafeCSS, nothing } from 'lit';
// @ts-ignore — vite resolves `?inline` to the stylesheet text
import styles0 from './host.css?inline';
import './light.css';
import { RadioFieldDefaults, type RadioFieldProps } from './contract';

const TAG = 'radio-field';

export class RadioField extends LitElement {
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
    hasDescription: { type: Boolean, attribute: 'has-description' },
    description: { type: String },
    label: { type: String },
    hasError: { type: Boolean, attribute: 'has-error' },
    error: { type: String },
  };

  declare state: RadioFieldProps['state'];
  declare valueType: RadioFieldProps['valueType'];
  declare hasDescription: RadioFieldProps['hasDescription'];
  declare description: RadioFieldProps['description'];
  declare label: RadioFieldProps['label'];
  declare hasError: RadioFieldProps['hasError'];
  declare error: RadioFieldProps['error'];

  constructor() {
    super();
    Object.assign(this, RadioFieldDefaults);
  }

  willUpdate() {
    this.setAttribute('data-element', 'root');
    { const v = this.state === "disabled" ? 'true' : null; if (v == null || v === false) this.removeAttribute('aria-disabled'); else this.setAttribute('aria-disabled', v === true ? '' : String(v)); }
    { const v = this.state === "error" ? 'true' : null; if (v == null || v === false) this.removeAttribute('aria-invalid'); else this.setAttribute('aria-invalid', v === true ? '' : String(v)); }
    { const v = this.valueType === "checked" ? 'true' : null; if (v == null || v === false) this.removeAttribute('aria-checked'); else this.setAttribute('aria-checked', v === true ? '' : String(v)); }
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
        <div class="radio-field__checkbox-and-label" part="checkboxAndLabel" data-element="checkboxAndLabel">
          <div class="radio-field__radio" part="radio" data-element="radio">
            <div class="radio-field__selected" part="selected" data-element="selected">
            </div>
          </div>
          <label
            class="radio-field__label"
            part="label"
            data-element="label"
            id="label-role-id"
          >${this.label}</label>
        </div>
        ${this.hasDescription ? html`
          <div class="radio-field__description-row" part="descriptionRow" data-element="descriptionRow">
            <div class="radio-field__space" part="space" data-element="space">
            </div>
            <span
              class="radio-field__description"
              part="description"
              data-element="description"
              id="description-role-id"
            >${this.description}</span>
          </div>
        ` : nothing}
        ${this.hasError ? html`
          <div class="radio-field__error-row" part="errorRow" data-element="errorRow">
            <div class="radio-field__space" part="space" data-element="space">
            </div>
            <span
              class="radio-field__error"
              part="error"
              data-element="error"
              id="error-role-id"
            >${this.error}</span>
          </div>
        ` : nothing}
    `;
  }
}

// The registry is global — the authored and generated copies share a tag;
// whichever module loads first wins.
if (!customElements.get(TAG)) customElements.define(TAG, RadioField);
