// Override of the generated scaffold: shows the value prop instead of the fixed text (see overrides.css).
import * as React from 'react';
import './styles.css';
import './overrides.css';
import { CalendarMonthFieldDefaults, type CalendarMonthFieldProps } from './contract';
import { definedProps, restProps, glyphUrl } from '../../_runtime';

export interface CalendarMonthFieldScaffoldProps
  extends CalendarMonthFieldProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof CalendarMonthFieldProps | "className" | "style"> {
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const CalendarMonthFieldOwned = [
  "label",
  "open",
  "value",
  "className",
  "style",
] as const;

export function CalendarMonthField(props: CalendarMonthFieldScaffoldProps) {
  const p = { ...CalendarMonthFieldDefaults, ...definedProps(props) } as CalendarMonthFieldScaffoldProps;
  const rest = restProps(props, CalendarMonthFieldOwned);
  return (
    <div
      className={['calendar-month-field', p.className].filter(Boolean).join(' ')}
      data-element="root"
      {...rest}
      style={p.style}
    >
      {p.label != null && (
        <span className="calendar-month-field__label" data-element="label">
          {p.label}
        </span>
      )}
      <div className="calendar-month-field__select" data-element="select">
        <span className="calendar-month-field__september" data-element="september">
          {p.value ?? 'September'}
        </span>
        <span className="calendar-month-field__chevron-down" data-element="chevronDown" style={{ ['--glyph' as string]: glyphUrl("chevron-down") } as React.CSSProperties} aria-hidden="true" />
        {p.open && (
          <div className="calendar-month-field__options" data-element="options">
            <span className="calendar-month-field__january" data-element="january">
              January
            </span>
            <span className="calendar-month-field__february" data-element="february">
              February
            </span>
            <span className="calendar-month-field__march" data-element="march">
              March
            </span>
            <span className="calendar-month-field__april" data-element="april">
              April
            </span>
            <span className="calendar-month-field__may" data-element="may">
              May
            </span>
            <span className="calendar-month-field__june" data-element="june">
              June
            </span>
            <span className="calendar-month-field__july" data-element="july">
              July
            </span>
            <span className="calendar-month-field__august" data-element="august">
              August
            </span>
            <span className="calendar-month-field__september" data-element="september">
              September
            </span>
            <span className="calendar-month-field__october" data-element="october">
              October
            </span>
            <span className="calendar-month-field__november" data-element="november">
              November
            </span>
            <span className="calendar-month-field__december" data-element="december">
              December
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
