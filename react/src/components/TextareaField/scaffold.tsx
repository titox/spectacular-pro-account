// Generated. Do not edit — regenerate with `specs react`.
import * as React from 'react';
import './styles.css';
import { TextareaFieldDefaults, type TextareaFieldProps } from './contract';
import { definedProps, restProps, glyphUrl } from '../../_runtime';

export interface TextareaFieldScaffoldProps
  extends TextareaFieldProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof TextareaFieldProps | "className" | "style" | "htmlFor" | "descriptionId" | "errorMessageId"> {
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

const TextareaFieldOwned = [
  "state",
  "valueType",
  "label",
  "error",
  "description",
  "value",
  "htmlFor",
  "descriptionId",
  "errorMessageId",
  "className",
  "style",
] as const;

export function TextareaField(props: TextareaFieldScaffoldProps) {
  const p = { ...TextareaFieldDefaults, ...definedProps(props) } as TextareaFieldScaffoldProps;
  const rest = restProps(props, TextareaFieldOwned);
  const labelRoleId = React.useId();
  const descriptionRoleId = React.useId();
  const hintRoleId = React.useId();
  return (
    <div
      className={['textarea-field', p.className].filter(Boolean).join(' ')}
      data-element="root"
      aria-disabled={p.state === "disabled" ? 'true' : undefined}
      aria-invalid={p.state === "error" ? 'true' : undefined}
      {...rest}
      style={p.style}
    >
      {p.label != null && (
        <label
          className="textarea-field__label"
          data-element="label"
          id={labelRoleId}
          htmlFor={p.htmlFor}
        >
          {p.state === "focus" ? "Label" : (p.state === "hover" ? "Label" : (p.label))}
        </label>
      )}
      {p.description != null && (
        <span
          className="textarea-field__description"
          data-element="description"
          id={p.descriptionId ?? descriptionRoleId}
        >
          {p.state === "focus" ? "Description" : (p.state === "hover" ? "Description" : (p.description))}
        </span>
      )}
      <div className="textarea-field__textarea" data-element="textarea">
        <span className="textarea-field__value" data-element="value">
          {p.state === "focus" ? "Value" : (p.state === "hover" ? "Value" : (p.value))}
        </span>
        <span className="textarea-field__drag" data-element="drag" style={{ ['--glyph' as string]: glyphUrl("drag") } as React.CSSProperties} aria-hidden="true" />
      </div>
      {p.error != null && (
        <span
          className="textarea-field__hint"
          data-element="hint"
          id={p.errorMessageId ?? hintRoleId}
        >
          {p.state === "focus" ? "Hint" : (p.state === "hover" ? "Hint" : (p.error))}
        </span>
      )}
    </div>
  );
}
