// Override of the generated scaffold: uses the Month and Year Field overrides.
import * as React from 'react';
import './styles.css';
import { type CalendarSelectGroupProps } from './contract';
import { definedProps, restProps } from '../../_runtime';
import { CalendarMonthField } from '../CalendarMonthField/component';
import { CalendarYearField } from '../CalendarYearField/component';

export interface CalendarSelectGroupScaffoldProps
  extends CalendarSelectGroupProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof CalendarSelectGroupProps | "className" | "style"> {
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const CalendarSelectGroupOwned = [
  "className",
  "style",
] as const;

export function CalendarSelectGroup(props: CalendarSelectGroupScaffoldProps) {
  const p = definedProps(props) as CalendarSelectGroupScaffoldProps;
  const rest = restProps(props, CalendarSelectGroupOwned);
  return (
    <div
      className={['calendar-select-group', p.className].filter(Boolean).join(' ')}
      data-element="root"
      {...rest}
      style={p.style}
    >
      <CalendarMonthField className="calendar-select-group__calendar-month-field" data-element="calendarMonthField" {...{ open: false, value: "Sep" }} />
      <CalendarYearField className="calendar-select-group__calendar-year-field" data-element="calendarYearField" {...{ value: "2025" }} />
    </div>
  );
}
