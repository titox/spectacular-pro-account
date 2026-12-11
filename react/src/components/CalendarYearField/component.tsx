// Override of the generated scaffold: shows the value prop instead of the fixed text (see overrides.css).
import * as React from 'react';
import './styles.css';
import './overrides.css';
import { type CalendarYearFieldProps } from './contract';
import { definedProps, restProps, glyphUrl } from '../../_runtime';

export interface CalendarYearFieldScaffoldProps
  extends CalendarYearFieldProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof CalendarYearFieldProps | "className" | "style"> {
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const CalendarYearFieldOwned = [
  "value",
  "className",
  "style",
] as const;

export function CalendarYearField(props: CalendarYearFieldScaffoldProps) {
  const p = definedProps(props) as CalendarYearFieldScaffoldProps;
  const rest = restProps(props, CalendarYearFieldOwned);
  return (
    <div
      className={['calendar-year-field', p.className].filter(Boolean).join(' ')}
      data-element="root"
      {...rest}
      style={p.style}
    >
      <span className="calendar-year-field__label" data-element="label">
        Label
      </span>
      <div className="calendar-year-field__select" data-element="select">
        <span className="calendar-year-field__2025" data-element="2025">
          {p.value ?? '2025'}
        </span>
        <span className="calendar-year-field__chevron-down" data-element="chevronDown" style={{ ['--glyph' as string]: glyphUrl("chevron-down") } as React.CSSProperties} aria-hidden="true" />
        <div className="calendar-year-field__options" data-element="options">
          <span className="calendar-year-field__2025" data-element="2025">
            2025
          </span>
          <span className="calendar-year-field__2025" data-element="2025">
            2025
          </span>
          <span className="calendar-year-field__2024" data-element="2024">
            2024
          </span>
          <span className="calendar-year-field__2023" data-element="2023">
            2023
          </span>
          <span className="calendar-year-field__2022" data-element="2022">
            2022
          </span>
          <span className="calendar-year-field__2021" data-element="2021">
            2021
          </span>
          <span className="calendar-year-field__2020" data-element="2020">
            2020
          </span>
          <span className="calendar-year-field__2019" data-element="2019">
            2019
          </span>
          <span className="calendar-year-field__2018" data-element="2018">
            2018
          </span>
          <span className="calendar-year-field__2017" data-element="2017">
            2017
          </span>
          <span className="calendar-year-field__2016" data-element="2016">
            2016
          </span>
          <span className="calendar-year-field__2015" data-element="2015">
            2015
          </span>
          <span className="calendar-year-field__2014" data-element="2014">
            2014
          </span>
        </div>
      </div>
    </div>
  );
}
