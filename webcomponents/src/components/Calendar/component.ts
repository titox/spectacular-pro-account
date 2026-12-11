// Override of the generated scaffold: the emit repeated one day cell and one weekday label and
// pointed both arrows right; this restates the Figma content (September 2025, 9 to 13 selected) as data.
import { LitElement, html, css, unsafeCSS, nothing } from 'lit';
// @ts-ignore — vite resolves `?inline` to the stylesheet text
import styles0 from './host.css?inline';
import './light.css';
import { type CalendarProps } from './contract';
import '../IconButton/scaffold';
import '../CalendarSelectGroup/component';
import '../CalendarButton/component';

const TAG = 'calendar-el';

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
type Day = [number: string, state: string];
const d = (n: number, state = 'default'): Day => [String(n), state];
/** The Figma frame: September 2025, a range from 9 to 13. */
const WEEKS: Day[][] = [
  [d(1, 'hidden'), d(1), d(2), d(3), d(4), d(5), d(6)],
  [d(7), d(8), d(9, 'active'), d(10, 'range'), d(11, 'range'), d(12, 'range'), d(13, 'active')],
  [d(14), d(15), d(16), d(17), d(18), d(19), d(20)],
  [d(21), d(22), d(23), d(24), d(25), d(26), d(27)],
  [d(28), d(29), d(30), d(1, 'disabled'), d(2, 'disabled'), d(3, 'disabled'), d(4, 'disabled')],
];

export class Calendar extends LitElement {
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
        <div class="calendar__block" part="block" data-element="block">
          <icon-button class="calendar__icon-button" part="iconButton" data-element="iconButton" .icon=${"chevronLeft"} .variant=${"subtle"} .state=${"default"} .size=${"small"}></icon-button>
          <calendar-select-group class="calendar__calendar-select-group" part="calendarSelectGroup" data-element="calendarSelectGroup"></calendar-select-group>
          <icon-button class="calendar__icon-button" part="iconButton" data-element="iconButton" .icon=${"chevronRight"} .variant=${"subtle"} .state=${"default"} .size=${"small"}></icon-button>
        </div>
        <div class="calendar__table" part="table" data-element="table">
          <div class="calendar__thead" part="thead" data-element="thead">
            ${WEEKDAYS.map((day) => html`<div class="calendar__td" part="td" data-element="td"><span class="calendar__day-picker" part="dayPicker" data-element="dayPicker">${day}</span></div>`)}
          </div>
          <div class="calendar__tbody" part="tbody" data-element="tbody">
            ${WEEKS.map((week) => html`<div class="calendar__row" part="row" data-element="row">${week.map(([number, state]) => html`<calendar-button class="calendar__calendar-button" part="calendarButton" data-element="calendarButton" .number=${number} .state=${state}></calendar-button>`)}</div>`)}
          </div>
        </div>
    `;
  }
}

// The registry is global — the authored and generated copies share a tag;
// whichever module loads first wins.
if (!customElements.get(TAG)) customElements.define(TAG, Calendar);
