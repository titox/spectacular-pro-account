// Generated. Do not edit — regenerate with `specs react`.
import * as React from 'react';
import './styles.css';
import { DateInputFieldDefaults, type DateInputFieldProps } from './contract';
import { definedProps, restProps } from '../../_runtime';

export interface DateInputFieldScaffoldProps
  extends DateInputFieldProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof DateInputFieldProps | "className" | "style" | "htmlFor" | "descriptionId"> {
  /** The control this label names, routed in by a composing component. */
  htmlFor?: string;
  /** The id a composing component wires its control's aria-describedby to. */
  descriptionId?: string;
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const DateInputFieldOwned = [
  "state",
  "valueType",
  "label",
  "error",
  "description",
  "day",
  "month",
  "year",
  "htmlFor",
  "descriptionId",
  "className",
  "style",
] as const;

export function DateInputField(props: DateInputFieldScaffoldProps) {
  const p = { ...DateInputFieldDefaults, ...definedProps(props) } as DateInputFieldScaffoldProps;
  const rest = restProps(props, DateInputFieldOwned);
  const labelRoleId = React.useId();
  const descriptionRoleId = React.useId();
  const errorRoleId = React.useId();
  return (
    <div
      className={['date-input-field', p.className].filter(Boolean).join(' ')}
      data-element="root"
      aria-disabled={p.state === "disabled" ? 'true' : undefined}
      aria-invalid={p.state === "error" ? 'true' : undefined}
      {...rest}
      style={p.style}
    >
      {p.label != null && (
        <label
          className="date-input-field__label"
          data-element="label"
          id={labelRoleId}
          htmlFor={p.htmlFor}
        >
          {p.state === "focus" ? "Label" : (p.state === "hover" ? "Label" : (p.label))}
        </label>
      )}
      {p.description != null && (
        <span
          className="date-input-field__description"
          data-element="description"
          id={p.descriptionId ?? descriptionRoleId}
        >
          {p.state === "focus" ? "Description" : (p.state === "hover" ? "Description" : (p.description))}
        </span>
      )}
      <div className="date-input-field__inputs" data-element="inputs">
        <div className="date-input-field__input" data-element="input">
          <span className="date-input-field__d-d" data-element="dD">
            {p.state === "focus" ? "DD" : (p.state === "hover" ? "DD" : (p.day))}
          </span>
        </div>
        <div className="date-input-field__input" data-element="input">
          <span className="date-input-field__m-m" data-element="mM">
            {p.state === "focus" ? "MM" : (p.state === "hover" ? "MM" : (p.month))}
          </span>
        </div>
        <div className="date-input-field__input" data-element="input">
          <span className="date-input-field__y-y-y-y" data-element="yYYY">
            {p.state === "focus" ? "YYYY" : (p.state === "hover" ? "YYYY" : (p.year))}
          </span>
        </div>
      </div>
      {p.error != null && p.state === "error" && (
        <span
          className="date-input-field__error"
          data-element="error"
          id={errorRoleId}
        >
          {p.error}
        </span>
      )}
    </div>
  );
}
