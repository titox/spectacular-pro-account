// Override of the generated scaffold: the emit repeated one day cell and one weekday label
// and pointed both arrows right. This restates the Figma content (September 2025, 9 to 13
// selected) as data.
import * as React from 'react';
import './styles.css';
import { type CalendarProps } from './contract';
import { definedProps, restProps } from '../../_runtime';
import { IconButton } from '../IconButton/scaffold';
import { CalendarSelectGroup } from '../CalendarSelectGroup/component';
import { CalendarButton } from '../CalendarButton/component';
import { type CalendarButtonState } from '../CalendarButton/contract';

export interface CalendarScaffoldProps
  extends CalendarProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof CalendarProps | "className" | "style"> {
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const CalendarOwned = [
  "className",
  "style",
] as const;

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

type Day = [number: string, state: CalendarButtonState];
const d = (n: number, state: CalendarButtonState = 'default'): Day => [String(n), state];

/** The Figma frame: September 2025, a range from 9 to 13. */
const WEEKS: Day[][] = [
  [d(1, 'hidden'), d(1), d(2), d(3), d(4), d(5), d(6)],
  [d(7), d(8), d(9, 'active'), d(10, 'range'), d(11, 'range'), d(12, 'range'), d(13, 'active')],
  [d(14), d(15), d(16), d(17), d(18), d(19), d(20)],
  [d(21), d(22), d(23), d(24), d(25), d(26), d(27)],
  [d(28), d(29), d(30), d(1, 'disabled'), d(2, 'disabled'), d(3, 'disabled'), d(4, 'disabled')],
];

export function Calendar(props: CalendarScaffoldProps) {
  const p = definedProps(props) as CalendarScaffoldProps;
  const rest = restProps(props, CalendarOwned);
  return (
    <div
      className={['calendar', p.className].filter(Boolean).join(' ')}
      data-element="root"
      {...rest}
      style={p.style}
    >
      <div className="calendar__block" data-element="block">
        <IconButton className="calendar__icon-button" data-element="iconButton" {...{ icon: "chevronLeft", variant: "subtle", state: "default", size: "small" }} />
        <CalendarSelectGroup className="calendar__calendar-select-group" data-element="calendarSelectGroup" />
        <IconButton className="calendar__icon-button" data-element="iconButton" {...{ icon: "chevronRight", variant: "subtle", state: "default", size: "small" }} />
      </div>
      <div className="calendar__table" data-element="table">
        <div className="calendar__thead" data-element="thead">
          {WEEKDAYS.map((day) => (
            <div key={day} className="calendar__td" data-element="td">
              <span className="calendar__day-picker" data-element="dayPicker">
                {day}
              </span>
            </div>
          ))}
        </div>
        <div className="calendar__tbody" data-element="tbody">
          {WEEKS.map((week, w) => (
            <div key={w} className="calendar__row" data-element="row">
              {week.map(([number, state], i) => (
                <CalendarButton key={i} className="calendar__calendar-button" data-element="calendarButton" number={number} state={state} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
