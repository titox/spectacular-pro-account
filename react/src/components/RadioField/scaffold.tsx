// Generated. Do not edit — regenerate with `specs react`.
import * as React from 'react';
import './styles.css';
import { RadioFieldDefaults, type RadioFieldProps } from './contract';
import { definedProps, restProps } from '../../_runtime';

export interface RadioFieldScaffoldProps
  extends RadioFieldProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof RadioFieldProps | "className" | "style" | "htmlFor" | "descriptionId" | "errorMessageId"> {
  /** The control this label names, routed in by a composing component. */
  htmlFor?: string;
  /** The id a composing component wires its control's aria-describedby to. */
  descriptionId?: string;
  /** The id a composing component wires its control's aria-describedby to. */
  errorMessageId?: string;
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const RadioFieldOwned = [
  "state",
  "valueType",
  "hasDescription",
  "description",
  "label",
  "hasError",
  "error",
  "htmlFor",
  "descriptionId",
  "errorMessageId",
  "className",
  "style",
] as const;

export function RadioField(props: RadioFieldScaffoldProps) {
  const p = { ...RadioFieldDefaults, ...definedProps(props) } as RadioFieldScaffoldProps;
  const rest = restProps(props, RadioFieldOwned);
  const labelRoleId = React.useId();
  const descriptionRoleId = React.useId();
  const errorRoleId = React.useId();
  return (
    <div
      className={['radio-field', p.className].filter(Boolean).join(' ')}
      data-element="root"
      aria-disabled={p.state === "disabled" ? 'true' : undefined}
      aria-invalid={p.state === "error" ? 'true' : undefined}
      aria-checked={p.valueType === "checked" ? 'true' : undefined}
      {...rest}
      style={p.style}
    >
      <div className="radio-field__checkbox-and-label" data-element="checkboxAndLabel">
        <div className="radio-field__radio" data-element="radio">
          <div className="radio-field__selected" data-element="selected">
          </div>
        </div>
        <label
          className="radio-field__label"
          data-element="label"
          id={labelRoleId}
          htmlFor={p.htmlFor}
        >
          {p.label}
        </label>
      </div>
      {p.hasDescription && (
        <div className="radio-field__description-row" data-element="descriptionRow">
          <div className="radio-field__space" data-element="space">
          </div>
          <span
            className="radio-field__description"
            data-element="description"
            id={p.descriptionId ?? descriptionRoleId}
          >
            {p.description}
          </span>
        </div>
      )}
      {p.hasError && (
        <div className="radio-field__error-row" data-element="errorRow">
          <div className="radio-field__space" data-element="space">
          </div>
          <span
            className="radio-field__error"
            data-element="error"
            id={p.errorMessageId ?? errorRoleId}
          >
            {p.error}
          </span>
        </div>
      )}
    </div>
  );
}
