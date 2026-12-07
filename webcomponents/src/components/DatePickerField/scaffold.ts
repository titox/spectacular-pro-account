// Generated. Do not edit — regenerate with `specs webcomponents`.
import { LitElement, html, css, unsafeCSS, nothing } from 'lit';
// @ts-ignore — vite resolves `?inline` to the stylesheet text
import styles0 from './host.css?inline';
import './light.css';
import { DatePickerFieldDefaults, type DatePickerFieldProps } from './contract';
import { glyphStyle, glyphUrl } from '../../_runtime';

const TAG = 'date-picker-field';

export class DatePickerField extends LitElement {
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
    label: { type: String },
    error: { type: String },
    description: { type: String },
    value: { type: String },
  };

  declare state: DatePickerFieldProps['state'];
  declare valueType: DatePickerFieldProps['valueType'];
  declare label: DatePickerFieldProps['label'];
  declare error: DatePickerFieldProps['error'];
  declare description: DatePickerFieldProps['description'];
  declare value: DatePickerFieldProps['value'];

  constructor() {
    super();
    Object.assign(this, DatePickerFieldDefaults);
  }

  willUpdate() {
    this.setAttribute('data-element', 'root');
    { const v = this.state ?? null; if (v == null || v === false) this.removeAttribute('data-state'); else this.setAttribute('data-state', v === true ? '' : String(v)); }
    { const v = this.state === "disabled" ? true : null; if (v == null || v === false) this.removeAttribute('disabled'); else this.setAttribute('disabled', v === true ? '' : String(v)); }
    this._internals.setFormValue(this.value ?? '');
    this._internals.setValidity(this.state === "error" ? { customError: true } : {}, this.state === "error" ? 'invalid' : undefined);
  }

  /** Fires on every keystroke, after the value updates. */
  onChange?: (e: Event) => void;
  /** What happens on blur — typically validation — is the consumer's. */
  onBlur?: (e: FocusEvent) => void;
  /** Form submission identity. */
  name?: string;

  /** The single state transition this control owns. */
  private _textboxInput(e: Event) {
    const next = (e.target as HTMLInputElement).value;
    this.value = next;
    this.onChange?.(e);
    this.dispatchEvent(new CustomEvent('value-change', {
      detail: { value: this.value },
      bubbles: true,
      composed: true,
    }));
  }

  static formAssociated = true;
  private _internals = this.attachInternals();
  /** Fires on click, Enter and Space. */
  onClick?: (e: MouseEvent) => void;
  type?: 'button' | 'submit' | 'reset';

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
            class="date-picker-field__label"
            part="label"
            data-element="label"
            for="textbox-role-id"
          >${this.state === "focus" ? "Label" : (this.state === "hover" ? "Label" : (this.label))}</label>
        ` : nothing}
        ${this.description != null ? html`
          <span
            class="date-picker-field__description"
            part="description"
            data-element="description"
            id="description-role-id"
          >${this.state === "focus" ? "Description" : (this.state === "hover" ? "Description" : (this.description))}</span>
        ` : nothing}
        <div class="date-picker-field__input" part="input" data-element="input">
          <input
            class="date-picker-field__textbox"
            part="textbox"
            data-element="textbox"
            id="textbox-role-id"
            type="text"
            .value=${this.value ?? ''}
            @input=${(e: Event) => this._textboxInput(e)}
            ?disabled=${this.state === "disabled"}
            aria-invalid=${this.state === "error" ? 'true' : undefined}
            aria-describedby=${['description-role-id', this.state === "error" ? 'error-role-id' : null].filter(Boolean).join(' ') || undefined}
            name=${this.name ?? undefined}
            @blur=${(e: FocusEvent) => this.onBlur?.(e)}
          />
          <span class="date-picker-field__calendar" data-element="calendar" style=${glyphStyle(glyphUrl("calendar"))} aria-hidden="true" type="button" @click=${(e: MouseEvent) => this.onClick?.(e)} @focus=${(e: FocusEvent) => this.onFocus?.(e)} @blur=${(e: FocusEvent) => this.onBlur?.(e)}></span>
        </div>
        ${this.error != null && this.state === "error" ? html`
          <span
            class="date-picker-field__error"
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
if (!customElements.get(TAG)) customElements.define(TAG, DatePickerField);
