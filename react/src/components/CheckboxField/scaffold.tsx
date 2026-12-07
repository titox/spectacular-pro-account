// Generated. Do not edit — regenerate with `specs react`.
import * as React from 'react';
import './styles.css';
import { CheckboxFieldDefaults, type CheckboxFieldProps } from './contract';
import { definedProps, restProps, glyphUrl } from '../../_runtime';

export interface CheckboxFieldScaffoldProps
  extends CheckboxFieldProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof CheckboxFieldProps | "className" | "style" | "onChange" | "onBlur" | "name" | "value"> {
  /** Fires after the checked state flips. */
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

const CheckboxFieldOwned = [
  "state",
  "valueType",
  "hasDescription",
  "description",
  "label",
  "hasError",
  "error",
  "required",
  "onChange",
  "onBlur",
  "name",
  "value",
  "className",
  "style",
] as const;

export function CheckboxField(props: CheckboxFieldScaffoldProps) {
  const p = { ...CheckboxFieldDefaults, ...definedProps(props) } as CheckboxFieldScaffoldProps;
  const rest = restProps(props, CheckboxFieldOwned);
  const checkboxRoleId = React.useId();
  const checkedProp = p.valueType === "checked";
  const [checked, setChecked] = React.useState(checkedProp);
  const [prevChecked, setPrevChecked] = React.useState(checkedProp);
  if (prevChecked !== checkedProp) { setPrevChecked(checkedProp); setChecked(checkedProp); }
  if (!(p.valueType === "indeterminate")) p.valueType = checked ? "checked" : "unchecked";
  const checkboxInputRef = React.useRef<HTMLInputElement>(null);
  React.useEffect(() => { if (checkboxInputRef.current) checkboxInputRef.current.indeterminate = p.valueType === "indeterminate"; });
  const descriptionRoleId = React.useId();
  const errorRoleId = React.useId();
  return (
    <div
      className={['checkbox-field', p.className].filter(Boolean).join(' ')}
      data-element="root"
      data-state={p.state}
      data-value-type={p.valueType}
      {...(p.required ? { 'data-required': '' } : {})}
      {...rest}
      style={p.style}
    >
      <div className="checkbox-field__checkbox-and-label" data-element="checkboxAndLabel">
        <input className="checkbox-field__checkbox-input" id={checkboxRoleId} type="checkbox" checked={checked} onChange={(e) => { const next = e.target.checked; setChecked(next); p.onChange?.(e); }} ref={checkboxInputRef} disabled={p.state === "disabled"} required={p.required} aria-invalid={p.state === "error" ? 'true' : undefined} aria-describedby={[descriptionRoleId, p.state === "error" ? errorRoleId : null].filter(Boolean).join(' ') || undefined} name={p.name} value={p.value} onBlur={p.onBlur} />
        <label
          className="checkbox-field__checkbox"
          data-element="checkbox"
          htmlFor={checkboxRoleId}
          aria-hidden="true"
        >
          {p.valueType === "indeterminate" && (
            <span className="checkbox-field__minus" data-element="minus" style={{ ['--glyph' as string]: glyphUrl("minus") } as React.CSSProperties} aria-hidden="true" />
          )}
          <span className="checkbox-field__check" data-element="check" style={{ ['--glyph' as string]: glyphUrl("check") } as React.CSSProperties} aria-hidden="true" />
        </label>
        <label
          className="checkbox-field__label"
          data-element="label"
          htmlFor={checkboxRoleId}
        >
          {p.state === "pressed" ? "Label" : (p.label)}
        </label>
      </div>
      {p.hasDescription && (
        <div className="checkbox-field__description-row" data-element="descriptionRow">
          {!(p.valueType === "indeterminate") && (
            <div className="checkbox-field__space" data-element="space">
            </div>
          )}
          {p.valueType === "indeterminate" && (
            <div className="checkbox-field__space" data-element="space">
            </div>
          )}
          <span
            className="checkbox-field__description"
            data-element="description"
            id={descriptionRoleId}
          >
            {p.state === "pressed" ? "Description" : (p.description)}
          </span>
        </div>
      )}
      {p.hasError && (
        <div className="checkbox-field__error-row" data-element="errorRow">
          <div className="checkbox-field__space" data-element="space">
          </div>
          <span
            className="checkbox-field__error"
            data-element="error"
            id={errorRoleId}
          >
            {p.state === "pressed" ? "Error" : (p.error)}
          </span>
        </div>
      )}
    </div>
  );
}
