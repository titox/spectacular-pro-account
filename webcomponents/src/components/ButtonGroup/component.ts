// Hand-written entry point: emit uses this file in place of scaffold.ts.
// The emitted group draws the end button twice with the label "Button". This version draws a
// start and an end button and takes their labels as properties.
import { LitElement, html, css, unsafeCSS, nothing } from 'lit';
// @ts-ignore — vite resolves `?inline` to the stylesheet text
import styles0 from './host.css?inline';
import './light.css';
import { ButtonGroupDefaults, type ButtonGroupProps } from './contract';
import '../Button/component';

const TAG = 'button-group';

export class ButtonGroup extends LitElement {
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
    css`@layer specs { :host([align="stack"]) .button-group__button { align-self: stretch; flex: 0 0 auto; width: auto; } }`,
    // Start, end and center hug the buttons, as in Figma: the emitted rules leave flex-grow: 1.
    css`@layer specs { :host([align="start"]) .button-group__button, :host([align="end"]) .button-group__button, :host([align="center"]) .button-group__button { flex: 0 0 auto; } }`,
  ];

  static properties = {
    align: { type: String, reflect: true },
    buttonStart: { type: Boolean, attribute: 'button-start' },
    buttonEnd: { type: Boolean, attribute: 'button-end' },
    startLabel: { type: String, attribute: 'start-label' },
    endLabel: { type: String, attribute: 'end-label' },
    startVariant: { type: String, attribute: 'start-variant' },
  };

  declare align: ButtonGroupProps['align'];
  declare buttonStart: ButtonGroupProps['buttonStart'];
  declare buttonEnd: ButtonGroupProps['buttonEnd'];
  declare startLabel: string;
  declare endLabel: string;
  declare startVariant: string;

  constructor() {
    super();
    Object.assign(this, ButtonGroupDefaults);
    this.startLabel = 'Button';
    this.endLabel = 'Button';
    this.startVariant = 'subtle';
  }

  render() {
    return html`
        ${this.buttonStart ? html`
          <button-el class="button-group__button" part="button" data-element="button" .label=${this.startLabel} .variant=${this.startVariant} .state=${"default"} .size=${"medium"}></button-el>
        ` : nothing}
        ${this.buttonEnd ? html`
          <button-el class="button-group__button" part="button" data-element="button" .label=${this.endLabel} .variant=${"primary"} .state=${"default"} .size=${"medium"}></button-el>
        ` : nothing}
    `;
  }
}

// The registry is global — the authored and generated copies share a tag;
// whichever module loads first wins.
if (!customElements.get(TAG)) customElements.define(TAG, ButtonGroup);
