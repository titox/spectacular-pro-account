// Generated. Do not edit — regenerate with `specs react`.
import * as React from 'react';
import './styles.css';
import { DatePickerFieldDefaults, type DatePickerFieldProps } from './contract';
import { definedProps, restProps, glyphUrl } from '../../_runtime';

export interface DatePickerFieldScaffoldProps
  extends DatePickerFieldProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof DatePickerFieldProps | "className" | "style" | "onChange" | "onBlur" | "name" | "onClick" | "type"> {
  /** Fires on every keystroke, after the value updates. */
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  /** What happens on blur — typically validation — is the consumer's. */
  onBlur?: (e: React.FocusEvent) => void;
  /** Form submission identity. */
  name?: string;
  /** Fires on click, Enter and Space. */
  onClick?: (e: React.MouseEvent) => void;
  type?: 'button' | 'submit' | 'reset';
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const DatePickerFieldOwned = [
  "state",
  "valueType",
  "label",
  "error",
  "description",
  "value",
  "onChange",
  "onBlur",
  "name",
  "onClick",
  "type",
  "className",
  "style",
] as const;

export function DatePickerField(props: DatePickerFieldScaffoldProps) {
  const p = { ...DatePickerFieldDefaults, ...definedProps(props) } as DatePickerFieldScaffoldProps;
  const rest = restProps(props, DatePickerFieldOwned);
  const descriptionRoleId = React.useId();
  const textboxRoleId = React.useId();
  const valueProp = p.value ?? '';
  const [value, setValue] = React.useState(valueProp);
  const [prevValue, setPrevValue] = React.useState(valueProp);
  if (prevValue !== valueProp) { setPrevValue(valueProp); setValue(valueProp); }
  p.value = value;
  const errorRoleId = React.useId();
  return (
    <div
      className={['date-picker-field', p.className].filter(Boolean).join(' ')}
      data-element="root"
      data-state={p.state}
      {...rest}
      style={p.style}
    >
      {p.label != null && (
        <label
          className="date-picker-field__label"
          data-element="label"
          htmlFor={textboxRoleId}
        >
          {p.state === "focus" ? "Label" : (p.state === "hover" ? "Label" : (p.label))}
        </label>
      )}
      {p.description != null && (
        <span
          className="date-picker-field__description"
          data-element="description"
          id={descriptionRoleId}
        >
          {p.state === "focus" ? "Description" : (p.state === "hover" ? "Description" : (p.description))}
        </span>
      )}
      <div className="date-picker-field__input" data-element="input">
        <input
          className="date-picker-field__textbox"
          data-element="textbox"
          id={textboxRoleId}
          type="text"
          value={value}
          onChange={(e) => { const next = e.target.value; setValue(next); p.onChange?.(e); }}
          disabled={p.state === "disabled"}
          aria-invalid={p.state === "error" ? 'true' : undefined}
          aria-describedby={[descriptionRoleId, p.state === "error" ? errorRoleId : null].filter(Boolean).join(' ') || undefined}
          name={p.name}
          onBlur={p.onBlur}
        />
        <span className="date-picker-field__calendar" data-element="calendar" style={{ ['--glyph' as string]: glyphUrl("calendar") } as React.CSSProperties} aria-hidden="true" type="button" disabled={p.state === "disabled"} onClick={p.onClick} onFocus={p.onFocus} onBlur={p.onBlur} />
      </div>
      {p.error != null && p.state === "error" && (
        <span
          className="date-picker-field__error"
          data-element="error"
          id={errorRoleId}
        >
          {p.error}
        </span>
      )}
    </div>
  );
}
