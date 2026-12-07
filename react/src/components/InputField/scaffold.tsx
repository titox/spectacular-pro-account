// Generated. Do not edit — regenerate with `specs react`.
import * as React from 'react';
import './styles.css';
import { InputFieldDefaults, type InputFieldProps } from './contract';
import { definedProps, restProps } from '../../_runtime';

export interface InputFieldScaffoldProps
  extends InputFieldProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof InputFieldProps | "className" | "style" | "onChange" | "onBlur" | "name"> {
  /** Fires on every keystroke, after the value updates. */
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  /** What happens on blur — typically validation — is the consumer's. */
  onBlur?: (e: React.FocusEvent) => void;
  /** Form submission identity. */
  name?: string;
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const InputFieldOwned = [
  "state",
  "valueType",
  "label",
  "error",
  "description",
  "value",
  "onChange",
  "onBlur",
  "name",
  "className",
  "style",
] as const;

export function InputField(props: InputFieldScaffoldProps) {
  const p = { ...InputFieldDefaults, ...definedProps(props) } as InputFieldScaffoldProps;
  const rest = restProps(props, InputFieldOwned);
  const inputRoleId = React.useId();
  const valueProp = p.value ?? '';
  const [value, setValue] = React.useState(valueProp);
  const [prevValue, setPrevValue] = React.useState(valueProp);
  if (prevValue !== valueProp) { setPrevValue(valueProp); setValue(valueProp); }
  p.value = value;
  const descriptionRoleId = React.useId();
  const errorRoleId = React.useId();
  return (
    <div
      className={['input-field', p.className].filter(Boolean).join(' ')}
      data-element="root"
      data-state={p.state}
      {...rest}
      style={p.style}
    >
      {p.label != null && (
        <label
          className="input-field__label"
          data-element="label"
          htmlFor={inputRoleId}
        >
          {p.label}
        </label>
      )}
      <input
        className="input-field__input"
        data-element="input"
        id={inputRoleId}
        type="text"
        value={value}
        onChange={(e) => { const next = e.target.value; setValue(next); p.onChange?.(e); }}
        disabled={p.state === "disabled"}
        aria-invalid={p.state === "error" ? 'true' : undefined}
        aria-describedby={[descriptionRoleId, p.state === "error" ? errorRoleId : null].filter(Boolean).join(' ') || undefined}
        name={p.name}
        onBlur={p.onBlur}
      />
      {p.description != null && (
        <span
          className="input-field__description"
          data-element="description"
          id={descriptionRoleId}
        >
          {p.description}
        </span>
      )}
      {p.error != null && (
        <span
          className="input-field__error"
          data-element="error"
          id={errorRoleId}
        >
          {p.error}
        </span>
      )}
    </div>
  );
}
