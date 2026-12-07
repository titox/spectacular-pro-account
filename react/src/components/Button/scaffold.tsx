// Generated. Do not edit — regenerate with `specs react`.
import * as React from 'react';
import './styles.css';
import { ButtonDefaults, type ButtonProps } from './contract';
import { definedProps, restProps, glyphUrl, glyphUrlFor } from '../../_runtime';

export interface ButtonScaffoldProps
  extends ButtonProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof ButtonProps | "className" | "style"> {
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const ButtonOwned = [
  "variant",
  "state",
  "size",
  "label",
  "iconEnd",
  "iconStart",
  "className",
  "style",
] as const;

export function Button(props: ButtonScaffoldProps) {
  const p = { ...ButtonDefaults, ...definedProps(props) } as ButtonScaffoldProps;
  const rest = restProps(props, ButtonOwned);
  return (
    <div
      className={['button', p.className].filter(Boolean).join(' ')}
      data-element="root"
      data-size={p.size}
      data-variant={p.variant}
      aria-disabled={p.state === "disabled" ? 'true' : undefined}
      {...rest}
      style={p.style}
    >
      {p.iconEnd != null && (
        <span className="button__container" data-element="container" style={{ ['--glyph' as string]: p.state === "loading" ? glyphUrl("x") : p.state === "focus" ? glyphUrl("x") : glyphUrlFor(p.iconEnd) } as React.CSSProperties} aria-hidden="true" />
      )}
      <span className="button__button" data-element="button">
        {p.state === "loading" ? "Button" : (p.state === "focus" ? "Button" : (p.label))}
      </span>
      {p.iconEnd != null && (
        <span className="button__container" data-element="container" style={{ ['--glyph' as string]: p.state === "loading" ? glyphUrl("x") : p.state === "focus" ? glyphUrl("x") : glyphUrlFor(p.iconEnd) } as React.CSSProperties} aria-hidden="true" />
      )}
    </div>
  );
}
