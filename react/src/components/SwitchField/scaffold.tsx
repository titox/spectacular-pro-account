// Generated. Do not edit — regenerate with `specs react`.
import * as React from 'react';
import './styles.css';
import { SwitchFieldDefaults, type SwitchFieldProps } from './contract';
import { definedProps, restProps, glyphUrl } from '../../_runtime';

export interface SwitchFieldScaffoldProps
  extends SwitchFieldProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof SwitchFieldProps | "className" | "style" | "onChange" | "onBlur" | "name" | "value"> {
  /** Fires after the on/off state flips. */
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  /** What happens on blur — typically validation — is the consumer's. */
  onBlur?: (e: React.FocusEvent) => void;
  /** Form submission identity. */
  name?: string;
  /** Submitted value. */
  value?: string;
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const SwitchFieldOwned = [
  "state",
  "valueType",
  "description",
  "label",
  "onChange",
  "onBlur",
  "name",
  "value",
  "className",
  "style",
] as const;

export function SwitchField(props: SwitchFieldScaffoldProps) {
  const p = { ...SwitchFieldDefaults, ...definedProps(props) } as SwitchFieldScaffoldProps;
  const rest = restProps(props, SwitchFieldOwned);
  const switchRoleId = React.useId();
  const checkedProp = p.valueType === "checked";
  const [checked, setChecked] = React.useState(checkedProp);
  const [prevChecked, setPrevChecked] = React.useState(checkedProp);
  if (prevChecked !== checkedProp) { setPrevChecked(checkedProp); setChecked(checkedProp); }
  p.valueType = checked ? "checked" : "unchecked";
  const descriptionRoleId = React.useId();
  return (
    <div
      className={['switch-field', p.className].filter(Boolean).join(' ')}
      data-element="root"
      data-state={p.state}
      data-value-type={p.valueType}
      {...rest}
      style={p.style}
    >
      <div className="switch-field__checkbox-and-label" data-element="checkboxAndLabel">
        {p.label != null && (
          <label
            className="switch-field__label"
            data-element="label"
            htmlFor={switchRoleId}
          >
            {p.state === "focus" ? "Label" : (p.state === "hover" ? "Label" : (p.label))}
          </label>
        )}
        <input className="switch-field__switch-input" id={switchRoleId} type="checkbox" role="switch" checked={checked} onChange={(e) => { const next = e.target.checked; setChecked(next); p.onChange?.(e); }} disabled={p.state === "disabled"} aria-describedby={descriptionRoleId} name={p.name} value={p.value} onBlur={p.onBlur} />
        <label
          className="switch-field__switch"
          data-element="switch"
          htmlFor={switchRoleId}
          aria-hidden="true"
        >
          <span className="switch-field__knob" data-element="knob" style={{ ['--glyph' as string]: glyphUrl("knob") } as React.CSSProperties} aria-hidden="true" />
        </label>
      </div>
      {p.description != null && (
        <span
          className="switch-field__description"
          data-element="description"
          id={descriptionRoleId}
        >
          {p.state === "focus" ? "Description" : (p.state === "hover" ? "Description" : (p.description))}
        </span>
      )}
    </div>
  );
}
