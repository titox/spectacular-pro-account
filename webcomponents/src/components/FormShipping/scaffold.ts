// Generated. Do not edit — regenerate with `specs webcomponents`.
import { LitElement, html, css, unsafeCSS, nothing } from 'lit';
// @ts-ignore — vite resolves `?inline` to the stylesheet text
import styles0 from './host.css?inline';
import './light.css';
import { type FormShippingProps } from './contract';
import '../Text/scaffold';
import '../InputField/component';
import '../SelectField/scaffold';
import '../TextareaField/scaffold';
import '../CheckboxField/scaffold';
import '../ButtonGroup/component';

const TAG = 'form-shipping';

export class FormShipping extends LitElement {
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

  render() {
    return html`
        <div class="form-shipping__legend" part="legend" data-element="legend">
          <span class="form-shipping__shipping-information" part="shippingInformation" data-element="shippingInformation">Shipping information</span>
          <text-el class="form-shipping__text" part="text" data-element="text" .text=${"We ship within 2 working days"}></text-el>
        </div>
        <input-field class="form-shipping__input-field" part="inputField" data-element="inputField" .value=${"Value"} .label=${"Full Name"} .state=${"default"} .valueType=${"placeholder"}></input-field>
        <select-field class="form-shipping__select-field" part="selectField" data-element="selectField" .error=${"Error"} .value=${"Value"} .open=${false} .label=${"Location"} .state=${"default"} .valueType=${"default"}></select-field>
        <textarea-field class="form-shipping__textarea-field" part="textareaField" data-element="textareaField" .value=${"Value"} .label=${"Delivery note"} .state=${"default"} .valueType=${"placeholder"}></textarea-field>
        <checkbox-field class="form-shipping__checkbox-field" part="checkboxField" data-element="checkboxField" .required=${true} .error=${"Error"} .hasError=${false} .label=${"I accept the terms"} .description=${"Read our T&Cs"} .hasDescription=${true} .state=${"default"} .valueType=${"checked"}></checkbox-field>
        <button-group class="form-shipping__button-group" part="buttonGroup" data-element="buttonGroup" .buttonEnd=${true} .buttonStart=${false} .align=${"justify"}></button-group>
    `;
  }
}

// The registry is global — the authored and generated copies share a tag;
// whichever module loads first wins.
if (!customElements.get(TAG)) customElements.define(TAG, FormShipping);
