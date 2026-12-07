// Generated. Do not edit — regenerate with `specs webcomponents`.
import { LitElement, html, css, unsafeCSS, nothing } from 'lit';
// @ts-ignore — vite resolves `?inline` to the stylesheet text
import styles0 from './host.css?inline';
import './light.css';
import { CheckboxFieldDefaults, type CheckboxFieldProps } from './contract';
import { glyphStyle, glyphUrl } from '../../_runtime';

const TAG = 'checkbox-field';

export class CheckboxField extends LitElement {
  // The shadow root contains a real interactive element; delegating focus
  // makes the host a real tab stop and keeps `:host(:focus-visible)`
  // matching, so the stylesheet needs no knowledge of the inner element.
  static shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };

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
    required: { type: Boolean },
  };

  declare state: CheckboxFieldProps['state'];
  declare valueType: CheckboxFieldProps['valueType'];
  declare hasDescription: CheckboxFieldProps['hasDescription'];
  declare description: CheckboxFieldProps['description'];
  declare label: CheckboxFieldProps['label'];
  declare hasError: CheckboxFieldProps['hasError'];
  declare error: CheckboxFieldProps['error'];
  declare required: CheckboxFieldProps['required'];

  constructor() {
    super();
    Object.assign(this, CheckboxFieldDefaults);
  }

  willUpdate() {
    this.setAttribute('data-element', 'root');
    { const v = this.state ?? null; if (v == null || v === false) this.removeAttribute('data-state'); else this.setAttribute('data-state', v === true ? '' : String(v)); }
    { const v = this.valueType ?? null; if (v == null || v === false) this.removeAttribute('data-value-type'); else this.setAttribute('data-value-type', v === true ? '' : String(v)); }
    { const v = this.required ? true : null; if (v == null || v === false) this.removeAttribute('data-required'); else this.setAttribute('data-required', v === true ? '' : String(v)); }
    { const v = this.state === "disabled" ? true : null; if (v == null || v === false) this.removeAttribute('disabled'); else this.setAttribute('disabled', v === true ? '' : String(v)); }
    this._internals.setFormValue(this.valueType === "checked" ? (this.value ?? 'on') : null);
    this._internals.setValidity(this.state === "error" ? { customError: true } : {}, this.state === "error" ? 'invalid' : undefined);
  }

  /** Fires after the checked state flips. */
  onChange?: (e: Event) => void;
  /** What happens on blur — typically validation — is the consumer's. */
  onBlur?: (e: FocusEvent) => void;
  /** Form submission identity. */
  name?: string;
  /** Submitted value. */
  value?: string;

  /** The single state transition this control owns. */
  private _checkboxChange(e: Event) {
    const next = (e.target as HTMLInputElement).checked;
    this.valueType = next ? "checked" : "unchecked";
    this.onChange?.(e);
    this.dispatchEvent(new CustomEvent('valueType-change', {
      detail: { valueType: this.valueType },
      bubbles: true,
      composed: true,
    }));
  }

  static formAssociated = true;
  private _internals = this.attachInternals();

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
        <div class="checkbox-field__checkbox-and-label" part="checkboxAndLabel" data-element="checkboxAndLabel">
          <input class="checkbox-field__checkbox-input" id="checkbox-role-id" type="checkbox" .checked=${this.valueType === "checked"} .indeterminate=${this.valueType === "indeterminate"} @change=${(e: Event) => this._checkboxChange(e)} ?disabled=${this.state === "disabled"} ?required=${this.required} aria-invalid=${this.state === "error" ? 'true' : undefined} aria-describedby=${['description-role-id', this.state === "error" ? 'error-role-id' : null].filter(Boolean).join(' ') || undefined} name=${this.name ?? undefined} value=${this.value ?? undefined} @blur=${(e: FocusEvent) => this.onBlur?.(e)} />
          <label
            class="checkbox-field__checkbox"
            part="checkbox"
            data-element="checkbox"
            for="checkbox-role-id"
            aria-hidden="true"
          >
            ${this.valueType === "indeterminate" ? html`
              <span class="checkbox-field__minus" data-element="minus" style=${glyphStyle(glyphUrl("minus"))} aria-hidden="true"></span>
            ` : nothing}
            <span class="checkbox-field__check" data-element="check" style=${glyphStyle(glyphUrl("check"))} aria-hidden="true"></span>
          </label>
          <label
            class="checkbox-field__label"
            part="label"
            data-element="label"
            for="checkbox-role-id"
          >${this.state === "pressed" ? "Label" : (this.label)}</label>
        </div>
        ${this.hasDescription ? html`
          <div class="checkbox-field__description-row" part="descriptionRow" data-element="descriptionRow">
            ${!(this.valueType === "indeterminate") ? html`
              <div class="checkbox-field__space" part="space" data-element="space">
              </div>
            ` : nothing}
            ${this.valueType === "indeterminate" ? html`
              <div class="checkbox-field__space" part="space" data-element="space">
              </div>
            ` : nothing}
            <span
              class="checkbox-field__description"
              part="description"
              data-element="description"
              id="description-role-id"
            >${this.state === "pressed" ? "Description" : (this.description)}</span>
          </div>
        ` : nothing}
        ${this.hasError ? html`
          <div class="checkbox-field__error-row" part="errorRow" data-element="errorRow">
            <div class="checkbox-field__space" part="space" data-element="space">
            </div>
            <span
              class="checkbox-field__error"
              part="error"
              data-element="error"
              id="error-role-id"
            >${this.state === "pressed" ? "Error" : (this.error)}</span>
          </div>
        ` : nothing}
    `;
  }
}

// The registry is global — the authored and generated copies share a tag;
// whichever module loads first wins.
if (!customElements.get(TAG)) customElements.define(TAG, CheckboxField);
