// Override of the generated scaffold (see overrides.css).
// The emit nests the label, the output and the track inside each other; this version draws
// a header row (label and output), the track with its two knobs, and the description.
import { LitElement, html, css, unsafeCSS, nothing } from 'lit';
// @ts-ignore — vite resolves `?inline` to the stylesheet text
import styles0 from './host.css?inline';
import './light.css';
// @ts-ignore
import overrides from './overrides.css?inline';
import { SliderFieldDefaults, type SliderFieldProps } from './contract';

const TAG = 'slider-field';

export class SliderField extends LitElement {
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

  static properties = {
    state: { type: String },
    label: { type: String },
    description: { type: String },
    hasLabel: { type: Boolean, attribute: 'has-label' },
  };

  declare state: SliderFieldProps['state'];
  declare label: SliderFieldProps['label'];
  declare description: SliderFieldProps['description'];
  declare hasLabel: SliderFieldProps['hasLabel'];

  constructor() {
    super();
    Object.assign(this, SliderFieldDefaults);
  }

  willUpdate() {
    this.setAttribute('data-element', 'root');
    { const v = this.state === "disabled" ? 'true' : null; if (v == null || v === false) this.removeAttribute('aria-disabled'); else this.setAttribute('aria-disabled', v === true ? '' : String(v)); }
  }

  render() {
    return html`
        <div class="slider-field__header" part="header" data-element="header">
          <span class="slider-field__label" part="label" data-element="label">${this.label}</span>
          <div class="slider-field__slider-output" part="sliderOutput" data-element="sliderOutput">
            <span class="slider-field__prefix" part="prefix" data-element="prefix">$</span>
            <span class="slider-field__value" part="value" data-element="value">0-100</span>
          </div>
        </div>
        <div class="slider-field__slider" part="slider" data-element="slider">
          <div class="slider-field__block" part="block" data-element="block">
            <div class="slider-field__knob-start" part="knobStart" data-element="knobStart"></div>
            <div class="slider-field__knob-end" part="knobEnd" data-element="knobEnd"></div>
          </div>
        </div>
        ${this.description != null ? html`
          <span class="slider-field__description" part="description" data-element="description">${this.description}</span>
        ` : nothing}
    `;
  }
}

// The registry is global — the authored and generated copies share a tag;
// whichever module loads first wins.
if (!customElements.get(TAG)) customElements.define(TAG, SliderField);
