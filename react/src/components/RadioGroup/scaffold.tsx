// Generated. Do not edit — regenerate with `specs react`.
import * as React from 'react';
import './styles.css';
import { RadioGroupDefaults, type RadioGroupProps } from './contract';
import { definedProps, restProps } from '../../_runtime';
import { RadioField } from '../RadioField/scaffold';

export interface RadioGroupScaffoldProps
  extends RadioGroupProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof RadioGroupProps | "className" | "style"> {
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const RadioGroupOwned = [
  "orientation",
  "groupLabel",
  "className",
  "style",
] as const;

export function RadioGroup(props: RadioGroupScaffoldProps) {
  const p = { ...RadioGroupDefaults, ...definedProps(props) } as RadioGroupScaffoldProps;
  const rest = restProps(props, RadioGroupOwned);
  return (
    <div
      className={['radio-group', p.className].filter(Boolean).join(' ')}
      data-element="root"
      data-orientation={p.orientation}
      {...rest}
      style={p.style}
    >
      <RadioField className="radio-group__radio-field" data-element="radioField" {...{ error: "Error", hasError: false, label: "Label", description: "Description", hasDescription: true, state: "default", valueType: "unchecked" }} />
      <RadioField className="radio-group__radio-field" data-element="radioField" {...{ error: "Error", hasError: false, label: "Label", description: "Description", hasDescription: true, state: "default", valueType: "unchecked" }} />
      <RadioField className="radio-group__radio-field" data-element="radioField" {...{ error: "Error", hasError: false, label: "Label", description: "Description", hasDescription: true, state: "default", valueType: "unchecked" }} />
      <RadioField className="radio-group__radio-field" data-element="radioField" {...{ error: "Error", hasError: false, label: "Label", description: "Description", hasDescription: true, state: "default", valueType: "unchecked" }} />
      <RadioField className="radio-group__radio-field" data-element="radioField" {...{ error: "Error", hasError: false, label: "Label", description: "Description", hasDescription: true, state: "default", valueType: "unchecked" }} />
    </div>
  );
}
