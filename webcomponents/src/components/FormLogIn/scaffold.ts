// Generated. Do not edit — regenerate with `specs webcomponents`.
import { LitElement, html, css, unsafeCSS, nothing } from 'lit';
// @ts-ignore — vite resolves `?inline` to the stylesheet text
import styles0 from './host.css?inline';
import './light.css';
import { type FormLogInProps } from './contract';
import '../InputField/component';
import '../ButtonGroup/component';
import '../TextLink/scaffold';

const TAG = 'form-log-in';

export class FormLogIn extends LitElement {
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
        <input-field class="form-log-in__input-field" part="inputField" data-element="inputField" .value=${"Value"} .label=${"Password"} .state=${"default"} .valueType=${"placeholder"}></input-field>
        <input-field class="form-log-in__input-field" part="inputField" data-element="inputField" .value=${"Value"} .label=${"Password"} .state=${"default"} .valueType=${"placeholder"}></input-field>
        <button-group class="form-log-in__button-group" part="buttonGroup" data-element="buttonGroup" .buttonEnd=${true} .buttonStart=${false} .align=${"justify"}></button-group>
        <text-link class="form-log-in__text-link" part="textLink" data-element="textLink" .text=${"Forgot password?"}></text-link>
    `;
  }
}

// The registry is global — the authored and generated copies share a tag;
// whichever module loads first wins.
if (!customElements.get(TAG)) customElements.define(TAG, FormLogIn);
