// Generated. Do not edit — regenerate with `specs webcomponents`.
import { LitElement, html, css, unsafeCSS, nothing } from 'lit';
// @ts-ignore — vite resolves `?inline` to the stylesheet text
import styles0 from './host.css?inline';
import './light.css';
import { DateInputFieldDefaults, type DateInputFieldProps } from './contract';

const TAG = 'date-input-field';

export class DateInputField extends LitElement {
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
    day: { type: String },
    month: { type: String },
    year: { type: String },
  };

  declare state: DateInputFieldProps['state'];
  declare valueType: DateInputFieldProps['valueType'];
  declare label: DateInputFieldProps['label'];
  declare error: DateInputFieldProps['error'];
  declare description: DateInputFieldProps['description'];
  declare day: DateInputFieldProps['day'];
  declare month: DateInputFieldProps['month'];
  declare year: DateInputFieldProps['year'];

  constructor() {
    super();
    Object.assign(this, DateInputFieldDefaults);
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
            class="date-input-field__label"
            part="label"
            data-element="label"
            id="label-role-id"
          >${this.state === "focus" ? "Label" : (this.state === "hover" ? "Label" : (this.label))}</label>
        ` : nothing}
        ${this.description != null ? html`
          <span
            class="date-input-field__description"
            part="description"
            data-element="description"
            id="description-role-id"
          >${this.state === "focus" ? "Description" : (this.state === "hover" ? "Description" : (this.description))}</span>
        ` : nothing}
        <div class="date-input-field__inputs" part="inputs" data-element="inputs">
          <div class="date-input-field__input" part="input" data-element="input">
            <span class="date-input-field__d-d" part="dD" data-element="dD">${this.state === "focus" ? "DD" : (this.state === "hover" ? "DD" : (this.day))}</span>
          </div>
          <div class="date-input-field__input" part="input" data-element="input">
            <span class="date-input-field__m-m" part="mM" data-element="mM">${this.state === "focus" ? "MM" : (this.state === "hover" ? "MM" : (this.month))}</span>
          </div>
          <div class="date-input-field__input" part="input" data-element="input">
            <span class="date-input-field__y-y-y-y" part="yYYY" data-element="yYYY">${this.state === "focus" ? "YYYY" : (this.state === "hover" ? "YYYY" : (this.year))}</span>
          </div>
        </div>
        ${this.error != null && this.state === "error" ? html`
          <span
            class="date-input-field__error"
            part="error"
            data-element="error"
            id="error-role-id"
          >${this.error}</span>
        ` : nothing}
    `;
  }
}

// The registry is global — the authored and generated copies share a tag;
// whichever module loads first wins.
if (!customElements.get(TAG)) customElements.define(TAG, DateInputField);
