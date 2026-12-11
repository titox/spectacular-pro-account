// Override of the generated scaffold: the emit dropped the Active, Range, Range Disabled
// and Hidden state styles; data-state carries them to overrides.css.
import * as React from 'react';
import './styles.css';
import './overrides.css';
import { CalendarButtonDefaults, type CalendarButtonProps } from './contract';
import { definedProps, restProps } from '../../_runtime';

export interface CalendarButtonScaffoldProps
  extends CalendarButtonProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof CalendarButtonProps | "className" | "style"> {
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const CalendarButtonOwned = [
  "state",
  "number",
  "className",
  "style",
] as const;

export function CalendarButton(props: CalendarButtonScaffoldProps) {
  const p = { ...CalendarButtonDefaults, ...definedProps(props) } as CalendarButtonScaffoldProps;
  const rest = restProps(props, CalendarButtonOwned);
  return (
    <div
      className={['calendar-button', p.className].filter(Boolean).join(' ')}
      data-element="root"
      data-state={p.state}
      aria-disabled={p.state === "disabled" ? 'true' : undefined}
      {...rest}
      style={p.style}
    >
      <span className="calendar-button__day-picker" data-element="dayPicker">
        {p.state === "hidden" ? "1" : (p.number)}
      </span>
    </div>
  );
}
