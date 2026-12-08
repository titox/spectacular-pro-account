// Override of the generated scaffold: card fidelity fixes (see overrides.css).
import { LitElement, html, css, unsafeCSS, nothing } from 'lit';
// @ts-ignore — vite resolves `?inline` to the stylesheet text
import styles0 from './host.css?inline';
import './light.css';
// @ts-ignore
import overrides from './overrides.css?inline';
import { type FormContactProps } from './contract';
import '../InputField/component';
import '../TextareaField/scaffold';
import '../ButtonGroup/component';

const TAG = 'form-contact';

export class FormContact extends LitElement {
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
    unsafeCSS(overrides),
  ];

  render() {
    return html`
        <input-field class="form-contact__input-field" part="inputField" data-element="inputField" .value=${"Value"} .label=${"Name"} .state=${"default"} .valueType=${"placeholder"}></input-field>
        <input-field class="form-contact__input-field" part="inputField" data-element="inputField" .value=${"Value"} .label=${"Surname"} .state=${"default"} .valueType=${"placeholder"}></input-field>
        <input-field class="form-contact__input-field" part="inputField" data-element="inputField" .value=${"Value"} .label=${"Email"} .state=${"default"} .valueType=${"placeholder"}></input-field>
        <textarea-field class="form-contact__textarea-field" part="textareaField" data-element="textareaField" .value=${"Value"} .label=${"Message"} .state=${"default"} .valueType=${"placeholder"}></textarea-field>
        <button-group class="form-contact__button-group" part="buttonGroup" data-element="buttonGroup" .buttonEnd=${true} .buttonStart=${false} .align=${"justify"} .endLabel=${"Submit"}></button-group>
    `;
  }
}

// The registry is global — the authored and generated copies share a tag;
// whichever module loads first wins.
if (!customElements.get(TAG)) customElements.define(TAG, FormContact);
