// Override of the generated scaffold (see overrides.css).
import * as React from 'react';
import './styles.css';
import './overrides.css';
import { CheckboxGroupDefaults, type CheckboxGroupProps } from './contract';
import { definedProps, restProps } from '../../_runtime';
import { CheckboxField } from '../CheckboxField/scaffold';

export interface CheckboxGroupScaffoldProps
  extends CheckboxGroupProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof CheckboxGroupProps | "className" | "style"> {
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const CheckboxGroupOwned = [
  "orientation",
  "className",
  "style",
] as const;

export function CheckboxGroup(props: CheckboxGroupScaffoldProps) {
  const p = { ...CheckboxGroupDefaults, ...definedProps(props) } as CheckboxGroupScaffoldProps;
  const rest = restProps(props, CheckboxGroupOwned);
  return (
    <div
      className={['checkbox-group', p.className].filter(Boolean).join(' ')}
      data-element="root"
      data-orientation={p.orientation}
      {...rest}
      style={p.style}
    >
      <CheckboxField className="checkbox-group__checkbox-field" data-element="checkboxField" {...{ required: true, error: "Error", hasError: false, label: "Label", description: "Description", hasDescription: true, state: "default", valueType: "checked" }} />
      <CheckboxField className="checkbox-group__checkbox-field" data-element="checkboxField" {...{ required: true, error: "Error", hasError: false, label: "Label", description: "Description", hasDescription: true, state: "default", valueType: "checked" }} />
      <CheckboxField className="checkbox-group__checkbox-field" data-element="checkboxField" {...{ required: true, error: "Error", hasError: false, label: "Label", description: "Description", hasDescription: true, state: "default", valueType: "checked" }} />
      <CheckboxField className="checkbox-group__checkbox-field" data-element="checkboxField" {...{ required: true, error: "Error", hasError: false, label: "Label", description: "Description", hasDescription: true, state: "default", valueType: "checked" }} />
      <CheckboxField className="checkbox-group__checkbox-field" data-element="checkboxField" {...{ required: true, error: "Error", hasError: false, label: "Label", description: "Description", hasDescription: true, state: "default", valueType: "checked" }} />
    </div>
  );
}
