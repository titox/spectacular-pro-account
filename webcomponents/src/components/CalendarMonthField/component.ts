// Override of the generated scaffold: shows the value prop instead of the fixed text (see overrides.css).
import { LitElement, html, css, unsafeCSS, nothing } from 'lit';
// @ts-ignore — vite resolves `?inline` to the stylesheet text
import styles0 from './host.css?inline';
import './light.css';
// @ts-ignore
import overrides from './overrides.css?inline';
import { CalendarMonthFieldDefaults, type CalendarMonthFieldProps } from './contract';
import { glyphStyle, glyphUrl } from '../../_runtime';

const TAG = 'calendar-month-field';

export class CalendarMonthField extends LitElement {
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
    label: { type: String },
    open: { type: Boolean },
    value: { type: String },
  };

  declare label: CalendarMonthFieldProps['label'];
  declare open: CalendarMonthFieldProps['open'];
  declare value: CalendarMonthFieldProps['value'];

  constructor() {
    super();
    Object.assign(this, CalendarMonthFieldDefaults);
  }

  render() {
    return html`
        ${this.label != null ? html`
          <span class="calendar-month-field__label" part="label" data-element="label">${this.label}</span>
        ` : nothing}
        <div class="calendar-month-field__select" part="select" data-element="select">
          <span class="calendar-month-field__september" part="september" data-element="september">${this.value ?? 'September'}</span>
          <span class="calendar-month-field__chevron-down" data-element="chevronDown" style=${glyphStyle(glyphUrl("chevron-down"))} aria-hidden="true"></span>
          ${this.open ? html`
            <div class="calendar-month-field__options" part="options" data-element="options">
              <span class="calendar-month-field__january" part="january" data-element="january">January</span>
              <span class="calendar-month-field__february" part="february" data-element="february">February</span>
              <span class="calendar-month-field__march" part="march" data-element="march">March</span>
              <span class="calendar-month-field__april" part="april" data-element="april">April</span>
              <span class="calendar-month-field__may" part="may" data-element="may">May</span>
              <span class="calendar-month-field__june" part="june" data-element="june">June</span>
              <span class="calendar-month-field__july" part="july" data-element="july">July</span>
              <span class="calendar-month-field__august" part="august" data-element="august">August</span>
              <span class="calendar-month-field__september" part="september" data-element="september">September</span>
              <span class="calendar-month-field__october" part="october" data-element="october">October</span>
              <span class="calendar-month-field__november" part="november" data-element="november">November</span>
              <span class="calendar-month-field__december" part="december" data-element="december">December</span>
            </div>
          ` : nothing}
        </div>
    `;
  }
}

// The registry is global — the authored and generated copies share a tag;
// whichever module loads first wins.
if (!customElements.get(TAG)) customElements.define(TAG, CalendarMonthField);
