// Override of the generated scaffold: uses the Month and Year Field overrides.
import { LitElement, html, css, unsafeCSS, nothing } from 'lit';
// @ts-ignore — vite resolves `?inline` to the stylesheet text
import styles0 from './host.css?inline';
import './light.css';
import { type CalendarSelectGroupProps } from './contract';
import '../CalendarMonthField/component';
import '../CalendarYearField/component';

const TAG = 'calendar-select-group';

export class CalendarSelectGroup extends LitElement {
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
        <calendar-month-field class="calendar-select-group__calendar-month-field" part="calendarMonthField" data-element="calendarMonthField" .open=${false} .value=${"Sep"}></calendar-month-field>
        <calendar-year-field class="calendar-select-group__calendar-year-field" part="calendarYearField" data-element="calendarYearField" .value=${"2025"}></calendar-year-field>
    `;
  }
}

// The registry is global — the authored and generated copies share a tag;
// whichever module loads first wins.
if (!customElements.get(TAG)) customElements.define(TAG, CalendarSelectGroup);
