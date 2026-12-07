// Generated. Do not edit — regenerate with `specs webcomponents`.
import { LitElement, html, css, unsafeCSS, nothing } from 'lit';
// @ts-ignore — vite resolves `?inline` to the stylesheet text
import styles0 from './host.css?inline';
import './light.css';
import { SwitchFieldDefaults, type SwitchFieldProps } from './contract';
import { glyphStyle, glyphUrl } from '../../_runtime';

const TAG = 'switch-field';

export class SwitchField extends LitElement {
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
    description: { type: String },
    label: { type: String },
  };

  declare state: SwitchFieldProps['state'];
  declare valueType: SwitchFieldProps['valueType'];
  declare description: SwitchFieldProps['description'];
  declare label: SwitchFieldProps['label'];

  constructor() {
    super();
    Object.assign(this, SwitchFieldDefaults);
  }

  willUpdate() {
    this.setAttribute('data-element', 'root');
    { const v = this.state ?? null; if (v == null || v === false) this.removeAttribute('data-state'); else this.setAttribute('data-state', v === true ? '' : String(v)); }
    { const v = this.valueType ?? null; if (v == null || v === false) this.removeAttribute('data-value-type'); else this.setAttribute('data-value-type', v === true ? '' : String(v)); }
    { const v = this.state === "disabled" ? true : null; if (v == null || v === false) this.removeAttribute('disabled'); else this.setAttribute('disabled', v === true ? '' : String(v)); }
    this._internals.setFormValue(this.valueType === "checked" ? (this.value ?? 'on') : null);
  }

  /** Fires after the on/off state flips. */
  onChange?: (e: Event) => void;
  /** What happens on blur — typically validation — is the consumer's. */
  onBlur?: (e: FocusEvent) => void;
  /** Form submission identity. */
  name?: string;
  /** Submitted value. */
  value?: string;

  /** The single state transition this control owns. */
  private _switchChange(e: Event) {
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
      default: return undefined;
    }
  }

  render() {
    return html`
        <div class="switch-field__checkbox-and-label" part="checkboxAndLabel" data-element="checkboxAndLabel">
          ${this.label != null ? html`
            <label
              class="switch-field__label"
              part="label"
              data-element="label"
              for="switch-role-id"
            >${this.state === "focus" ? "Label" : (this.state === "hover" ? "Label" : (this.label))}</label>
          ` : nothing}
          <input class="switch-field__switch-input" id="switch-role-id" type="checkbox" role="switch" .checked=${this.valueType === "checked"} @change=${(e: Event) => this._switchChange(e)} ?disabled=${this.state === "disabled"} aria-describedby="description-role-id" name=${this.name ?? undefined} value=${this.value ?? undefined} @blur=${(e: FocusEvent) => this.onBlur?.(e)} />
          <label
            class="switch-field__switch"
            part="switch"
            data-element="switch"
            for="switch-role-id"
            aria-hidden="true"
          >
            <span class="switch-field__knob" data-element="knob" style=${glyphStyle(glyphUrl("knob"))} aria-hidden="true"></span>
          </label>
        </div>
        ${this.description != null ? html`
          <span
            class="switch-field__description"
            part="description"
            data-element="description"
            id="description-role-id"
          >${this.state === "focus" ? "Description" : (this.state === "hover" ? "Description" : (this.description))}</span>
        ` : nothing}
    `;
  }
}

// The registry is global — the authored and generated copies share a tag;
// whichever module loads first wins.
if (!customElements.get(TAG)) customElements.define(TAG, SwitchField);
