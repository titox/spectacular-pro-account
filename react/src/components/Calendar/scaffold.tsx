// Generated. Do not edit — regenerate with `specs react`.
import * as React from 'react';
import './styles.css';
import { type CalendarProps } from './contract';
import { definedProps, restProps } from '../../_runtime';
import { IconButton } from '../IconButton/scaffold';
import { CalendarSelectGroup } from '../CalendarSelectGroup/component';
import { CalendarButton } from '../CalendarButton/scaffold';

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
        <IconButton className="calendar__icon-button" data-element="iconButton" {...{ icon: "chevronRight", variant: "subtle", state: "default", size: "small" }} />
        <CalendarSelectGroup className="calendar__calendar-select-group" data-element="calendarSelectGroup" />
        <IconButton className="calendar__icon-button" data-element="iconButton" {...{ icon: "chevronRight", variant: "subtle", state: "default", size: "small" }} />
      </div>
      <div className="calendar__table" data-element="table">
        <div className="calendar__thead" data-element="thead">
          <div className="calendar__td" data-element="td">
            <span className="calendar__day-picker" data-element="dayPicker">
              Sa
            </span>
          </div>
          <div className="calendar__td" data-element="td">
            <span className="calendar__day-picker" data-element="dayPicker">
              Sa
            </span>
          </div>
          <div className="calendar__td" data-element="td">
            <span className="calendar__day-picker" data-element="dayPicker">
              Sa
            </span>
          </div>
          <div className="calendar__td" data-element="td">
            <span className="calendar__day-picker" data-element="dayPicker">
              Sa
            </span>
          </div>
          <div className="calendar__td" data-element="td">
            <span className="calendar__day-picker" data-element="dayPicker">
              Sa
            </span>
          </div>
          <div className="calendar__td" data-element="td">
            <span className="calendar__day-picker" data-element="dayPicker">
              Sa
            </span>
          </div>
          <div className="calendar__td" data-element="td">
            <span className="calendar__day-picker" data-element="dayPicker">
              Sa
            </span>
          </div>
        </div>
        <div className="calendar__tbody" data-element="tbody">
          <div className="calendar__row" data-element="row">
            <CalendarButton className="calendar__calendar-button" data-element="calendarButton" {...{ number: "4", state: "disabled" }} />
            <CalendarButton className="calendar__calendar-button" data-element="calendarButton" {...{ number: "4", state: "disabled" }} />
            <CalendarButton className="calendar__calendar-button" data-element="calendarButton" {...{ number: "4", state: "disabled" }} />
            <CalendarButton className="calendar__calendar-button" data-element="calendarButton" {...{ number: "4", state: "disabled" }} />
            <CalendarButton className="calendar__calendar-button" data-element="calendarButton" {...{ number: "4", state: "disabled" }} />
            <CalendarButton className="calendar__calendar-button" data-element="calendarButton" {...{ number: "4", state: "disabled" }} />
            <CalendarButton className="calendar__calendar-button" data-element="calendarButton" {...{ number: "4", state: "disabled" }} />
          </div>
          <div className="calendar__row" data-element="row">
            <CalendarButton className="calendar__calendar-button" data-element="calendarButton" {...{ number: "4", state: "disabled" }} />
            <CalendarButton className="calendar__calendar-button" data-element="calendarButton" {...{ number: "4", state: "disabled" }} />
            <CalendarButton className="calendar__calendar-button" data-element="calendarButton" {...{ number: "4", state: "disabled" }} />
            <CalendarButton className="calendar__calendar-button" data-element="calendarButton" {...{ number: "4", state: "disabled" }} />
            <CalendarButton className="calendar__calendar-button" data-element="calendarButton" {...{ number: "4", state: "disabled" }} />
            <CalendarButton className="calendar__calendar-button" data-element="calendarButton" {...{ number: "4", state: "disabled" }} />
            <CalendarButton className="calendar__calendar-button" data-element="calendarButton" {...{ number: "4", state: "disabled" }} />
          </div>
          <div className="calendar__row" data-element="row">
            <CalendarButton className="calendar__calendar-button" data-element="calendarButton" {...{ number: "4", state: "disabled" }} />
            <CalendarButton className="calendar__calendar-button" data-element="calendarButton" {...{ number: "4", state: "disabled" }} />
            <CalendarButton className="calendar__calendar-button" data-element="calendarButton" {...{ number: "4", state: "disabled" }} />
            <CalendarButton className="calendar__calendar-button" data-element="calendarButton" {...{ number: "4", state: "disabled" }} />
            <CalendarButton className="calendar__calendar-button" data-element="calendarButton" {...{ number: "4", state: "disabled" }} />
            <CalendarButton className="calendar__calendar-button" data-element="calendarButton" {...{ number: "4", state: "disabled" }} />
            <CalendarButton className="calendar__calendar-button" data-element="calendarButton" {...{ number: "4", state: "disabled" }} />
          </div>
          <div className="calendar__row" data-element="row">
            <CalendarButton className="calendar__calendar-button" data-element="calendarButton" {...{ number: "4", state: "disabled" }} />
            <CalendarButton className="calendar__calendar-button" data-element="calendarButton" {...{ number: "4", state: "disabled" }} />
            <CalendarButton className="calendar__calendar-button" data-element="calendarButton" {...{ number: "4", state: "disabled" }} />
            <CalendarButton className="calendar__calendar-button" data-element="calendarButton" {...{ number: "4", state: "disabled" }} />
            <CalendarButton className="calendar__calendar-button" data-element="calendarButton" {...{ number: "4", state: "disabled" }} />
            <CalendarButton className="calendar__calendar-button" data-element="calendarButton" {...{ number: "4", state: "disabled" }} />
            <CalendarButton className="calendar__calendar-button" data-element="calendarButton" {...{ number: "4", state: "disabled" }} />
          </div>
          <div className="calendar__row" data-element="row">
            <CalendarButton className="calendar__calendar-button" data-element="calendarButton" {...{ number: "4", state: "disabled" }} />
            <CalendarButton className="calendar__calendar-button" data-element="calendarButton" {...{ number: "4", state: "disabled" }} />
            <CalendarButton className="calendar__calendar-button" data-element="calendarButton" {...{ number: "4", state: "disabled" }} />
            <CalendarButton className="calendar__calendar-button" data-element="calendarButton" {...{ number: "4", state: "disabled" }} />
            <CalendarButton className="calendar__calendar-button" data-element="calendarButton" {...{ number: "4", state: "disabled" }} />
            <CalendarButton className="calendar__calendar-button" data-element="calendarButton" {...{ number: "4", state: "disabled" }} />
            <CalendarButton className="calendar__calendar-button" data-element="calendarButton" {...{ number: "4", state: "disabled" }} />
          </div>
        </div>
      </div>
    </div>
  );
}
