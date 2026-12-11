// Override of the generated scaffold: shows the value prop instead of the fixed text (see overrides.css).
import { LitElement, html, css, unsafeCSS, nothing } from 'lit';
// @ts-ignore — vite resolves `?inline` to the stylesheet text
import styles0 from './host.css?inline';
import './light.css';
// @ts-ignore
import overrides from './overrides.css?inline';
import { type CalendarYearFieldProps } from './contract';
import { glyphStyle, glyphUrl } from '../../_runtime';

const TAG = 'calendar-year-field';

export class CalendarYearField extends LitElement {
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
    value: { type: String },
  };

  declare value: CalendarYearFieldProps['value'];

  render() {
    return html`
        <span class="calendar-year-field__label" part="label" data-element="label">Label</span>
        <div class="calendar-year-field__select" part="select" data-element="select">
          <span class="calendar-year-field__2025" part="2025" data-element="2025">${this.value ?? '2025'}</span>
          <span class="calendar-year-field__chevron-down" data-element="chevronDown" style=${glyphStyle(glyphUrl("chevron-down"))} aria-hidden="true"></span>
          <div class="calendar-year-field__options" part="options" data-element="options">
            <span class="calendar-year-field__2025" part="2025" data-element="2025">2025</span>
            <span class="calendar-year-field__2025" part="2025" data-element="2025">2025</span>
            <span class="calendar-year-field__2024" part="2024" data-element="2024">2024</span>
            <span class="calendar-year-field__2023" part="2023" data-element="2023">2023</span>
            <span class="calendar-year-field__2022" part="2022" data-element="2022">2022</span>
            <span class="calendar-year-field__2021" part="2021" data-element="2021">2021</span>
            <span class="calendar-year-field__2020" part="2020" data-element="2020">2020</span>
            <span class="calendar-year-field__2019" part="2019" data-element="2019">2019</span>
            <span class="calendar-year-field__2018" part="2018" data-element="2018">2018</span>
            <span class="calendar-year-field__2017" part="2017" data-element="2017">2017</span>
            <span class="calendar-year-field__2016" part="2016" data-element="2016">2016</span>
            <span class="calendar-year-field__2015" part="2015" data-element="2015">2015</span>
            <span class="calendar-year-field__2014" part="2014" data-element="2014">2014</span>
          </div>
        </div>
    `;
  }
}

// The registry is global — the authored and generated copies share a tag;
// whichever module loads first wins.
if (!customElements.get(TAG)) customElements.define(TAG, CalendarYearField);
