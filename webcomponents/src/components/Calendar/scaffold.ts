// Generated. Do not edit — regenerate with `specs webcomponents`.
import { LitElement, html, css, unsafeCSS, nothing } from 'lit';
// @ts-ignore — vite resolves `?inline` to the stylesheet text
import styles0 from './host.css?inline';
import './light.css';
import { type CalendarProps } from './contract';
import '../IconButton/scaffold';
import '../CalendarSelectGroup/component';
import '../CalendarButton/component';

const TAG = 'calendar-el';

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
          <icon-button class="calendar__icon-button" part="iconButton" data-element="iconButton" .icon=${"chevronRight"} .variant=${"subtle"} .state=${"default"} .size=${"small"}></icon-button>
          <calendar-select-group class="calendar__calendar-select-group" part="calendarSelectGroup" data-element="calendarSelectGroup"></calendar-select-group>
          <icon-button class="calendar__icon-button" part="iconButton" data-element="iconButton" .icon=${"chevronRight"} .variant=${"subtle"} .state=${"default"} .size=${"small"}></icon-button>
        </div>
        <div class="calendar__table" part="table" data-element="table">
          <div class="calendar__thead" part="thead" data-element="thead">
            <div class="calendar__td" part="td" data-element="td">
              <span class="calendar__day-picker" part="dayPicker" data-element="dayPicker">Sa</span>
            </div>
            <div class="calendar__td" part="td" data-element="td">
              <span class="calendar__day-picker" part="dayPicker" data-element="dayPicker">Sa</span>
            </div>
            <div class="calendar__td" part="td" data-element="td">
              <span class="calendar__day-picker" part="dayPicker" data-element="dayPicker">Sa</span>
            </div>
            <div class="calendar__td" part="td" data-element="td">
              <span class="calendar__day-picker" part="dayPicker" data-element="dayPicker">Sa</span>
            </div>
            <div class="calendar__td" part="td" data-element="td">
              <span class="calendar__day-picker" part="dayPicker" data-element="dayPicker">Sa</span>
            </div>
            <div class="calendar__td" part="td" data-element="td">
              <span class="calendar__day-picker" part="dayPicker" data-element="dayPicker">Sa</span>
            </div>
            <div class="calendar__td" part="td" data-element="td">
              <span class="calendar__day-picker" part="dayPicker" data-element="dayPicker">Sa</span>
            </div>
          </div>
          <div class="calendar__tbody" part="tbody" data-element="tbody">
            <div class="calendar__row" part="row" data-element="row">
              <calendar-button class="calendar__calendar-button" part="calendarButton" data-element="calendarButton" .number=${"4"} .state=${"disabled"}></calendar-button>
              <calendar-button class="calendar__calendar-button" part="calendarButton" data-element="calendarButton" .number=${"4"} .state=${"disabled"}></calendar-button>
              <calendar-button class="calendar__calendar-button" part="calendarButton" data-element="calendarButton" .number=${"4"} .state=${"disabled"}></calendar-button>
              <calendar-button class="calendar__calendar-button" part="calendarButton" data-element="calendarButton" .number=${"4"} .state=${"disabled"}></calendar-button>
              <calendar-button class="calendar__calendar-button" part="calendarButton" data-element="calendarButton" .number=${"4"} .state=${"disabled"}></calendar-button>
              <calendar-button class="calendar__calendar-button" part="calendarButton" data-element="calendarButton" .number=${"4"} .state=${"disabled"}></calendar-button>
              <calendar-button class="calendar__calendar-button" part="calendarButton" data-element="calendarButton" .number=${"4"} .state=${"disabled"}></calendar-button>
            </div>
            <div class="calendar__row" part="row" data-element="row">
              <calendar-button class="calendar__calendar-button" part="calendarButton" data-element="calendarButton" .number=${"4"} .state=${"disabled"}></calendar-button>
              <calendar-button class="calendar__calendar-button" part="calendarButton" data-element="calendarButton" .number=${"4"} .state=${"disabled"}></calendar-button>
              <calendar-button class="calendar__calendar-button" part="calendarButton" data-element="calendarButton" .number=${"4"} .state=${"disabled"}></calendar-button>
              <calendar-button class="calendar__calendar-button" part="calendarButton" data-element="calendarButton" .number=${"4"} .state=${"disabled"}></calendar-button>
              <calendar-button class="calendar__calendar-button" part="calendarButton" data-element="calendarButton" .number=${"4"} .state=${"disabled"}></calendar-button>
              <calendar-button class="calendar__calendar-button" part="calendarButton" data-element="calendarButton" .number=${"4"} .state=${"disabled"}></calendar-button>
              <calendar-button class="calendar__calendar-button" part="calendarButton" data-element="calendarButton" .number=${"4"} .state=${"disabled"}></calendar-button>
            </div>
            <div class="calendar__row" part="row" data-element="row">
              <calendar-button class="calendar__calendar-button" part="calendarButton" data-element="calendarButton" .number=${"4"} .state=${"disabled"}></calendar-button>
              <calendar-button class="calendar__calendar-button" part="calendarButton" data-element="calendarButton" .number=${"4"} .state=${"disabled"}></calendar-button>
              <calendar-button class="calendar__calendar-button" part="calendarButton" data-element="calendarButton" .number=${"4"} .state=${"disabled"}></calendar-button>
              <calendar-button class="calendar__calendar-button" part="calendarButton" data-element="calendarButton" .number=${"4"} .state=${"disabled"}></calendar-button>
              <calendar-button class="calendar__calendar-button" part="calendarButton" data-element="calendarButton" .number=${"4"} .state=${"disabled"}></calendar-button>
              <calendar-button class="calendar__calendar-button" part="calendarButton" data-element="calendarButton" .number=${"4"} .state=${"disabled"}></calendar-button>
              <calendar-button class="calendar__calendar-button" part="calendarButton" data-element="calendarButton" .number=${"4"} .state=${"disabled"}></calendar-button>
            </div>
            <div class="calendar__row" part="row" data-element="row">
              <calendar-button class="calendar__calendar-button" part="calendarButton" data-element="calendarButton" .number=${"4"} .state=${"disabled"}></calendar-button>
              <calendar-button class="calendar__calendar-button" part="calendarButton" data-element="calendarButton" .number=${"4"} .state=${"disabled"}></calendar-button>
              <calendar-button class="calendar__calendar-button" part="calendarButton" data-element="calendarButton" .number=${"4"} .state=${"disabled"}></calendar-button>
              <calendar-button class="calendar__calendar-button" part="calendarButton" data-element="calendarButton" .number=${"4"} .state=${"disabled"}></calendar-button>
              <calendar-button class="calendar__calendar-button" part="calendarButton" data-element="calendarButton" .number=${"4"} .state=${"disabled"}></calendar-button>
              <calendar-button class="calendar__calendar-button" part="calendarButton" data-element="calendarButton" .number=${"4"} .state=${"disabled"}></calendar-button>
              <calendar-button class="calendar__calendar-button" part="calendarButton" data-element="calendarButton" .number=${"4"} .state=${"disabled"}></calendar-button>
            </div>
            <div class="calendar__row" part="row" data-element="row">
              <calendar-button class="calendar__calendar-button" part="calendarButton" data-element="calendarButton" .number=${"4"} .state=${"disabled"}></calendar-button>
              <calendar-button class="calendar__calendar-button" part="calendarButton" data-element="calendarButton" .number=${"4"} .state=${"disabled"}></calendar-button>
              <calendar-button class="calendar__calendar-button" part="calendarButton" data-element="calendarButton" .number=${"4"} .state=${"disabled"}></calendar-button>
              <calendar-button class="calendar__calendar-button" part="calendarButton" data-element="calendarButton" .number=${"4"} .state=${"disabled"}></calendar-button>
              <calendar-button class="calendar__calendar-button" part="calendarButton" data-element="calendarButton" .number=${"4"} .state=${"disabled"}></calendar-button>
              <calendar-button class="calendar__calendar-button" part="calendarButton" data-element="calendarButton" .number=${"4"} .state=${"disabled"}></calendar-button>
              <calendar-button class="calendar__calendar-button" part="calendarButton" data-element="calendarButton" .number=${"4"} .state=${"disabled"}></calendar-button>
            </div>
          </div>
        </div>
    `;
  }
}

// The registry is global — the authored and generated copies share a tag;
// whichever module loads first wins.
if (!customElements.get(TAG)) customElements.define(TAG, Calendar);
