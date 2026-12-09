// Generated. Do not edit — regenerate with `specs react`.
import * as React from 'react';
import './styles.css';
import { SelectFieldDefaults, type SelectFieldProps } from './contract';
import { definedProps, restProps, glyphUrl } from '../../_runtime';

export interface SelectFieldScaffoldProps
  extends SelectFieldProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof SelectFieldProps | "className" | "style"> {
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const SelectFieldOwned = [
  "state",
  "valueType",
  "label",
  "error",
  "open",
  "description",
  "value",
  "className",
  "style",
] as const;

export function SelectField(props: SelectFieldScaffoldProps) {
  const p = { ...SelectFieldDefaults, ...definedProps(props) } as SelectFieldScaffoldProps;
  const rest = restProps(props, SelectFieldOwned);
  return (
    <div
      className={['select-field', p.className].filter(Boolean).join(' ')}
      data-element="root"
      aria-disabled={p.state === "disabled" ? 'true' : undefined}
      aria-invalid={p.state === "error" ? 'true' : undefined}
      {...rest}
      style={p.style}
    >
      {p.label != null && (
        <span className="select-field__label" data-element="label">
          {p.state === "focus" ? "Label" : (p.state === "hover" ? "Label" : (p.label))}
        </span>
      )}
      {p.description != null && (
        <span className="select-field__description" data-element="description">
          {p.state === "focus" ? "Description" : (p.state === "hover" ? "Description" : (p.description))}
        </span>
      )}
      <div className="select-field__select" data-element="select">
        <span className="select-field__value" data-element="value">
          {p.state === "focus" ? "Value" : (p.state === "hover" ? "Value" : (p.value))}
        </span>
        <span className="select-field__chevron-down" data-element="chevronDown" style={{ ['--glyph' as string]: glyphUrl("chevron-down") } as React.CSSProperties} aria-hidden="true" />
        {p.open && (
          <div className="select-field__options" data-element="options">
            <span className="select-field__hello-world" data-element="helloWorld">
              Hello World
            </span>
            <span className="select-field__text-option2" data-element="textOption2">
              Option 2
            </span>
            <span className="select-field__text-option3" data-element="textOption3">
              Option 3
            </span>
            <span className="select-field__text-option4" data-element="textOption4">
              Option 4
            </span>
            <span className="select-field__text-option5" data-element="textOption5">
              Option 5
            </span>
          </div>
        )}
      </div>
      {p.error != null && p.state === "error" && (
        <span className="select-field__error" data-element="error">
          {p.error}
        </span>
      )}
    </div>
  );
}
