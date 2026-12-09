// Generated. Do not edit — regenerate with `specs react`.
import * as React from 'react';
import './styles.css';
import { ButtonDangerDefaults, type ButtonDangerProps } from './contract';
import { definedProps, restProps, glyphUrl, glyphUrlFor } from '../../_runtime';

export interface ButtonDangerScaffoldProps
  extends ButtonDangerProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof ButtonDangerProps | "className" | "style"> {
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const ButtonDangerOwned = [
  "variant",
  "state",
  "size",
  "label",
  "iconEnd",
  "iconStart",
  "className",
  "style",
] as const;

export function ButtonDanger(props: ButtonDangerScaffoldProps) {
  const p = { ...ButtonDangerDefaults, ...definedProps(props) } as ButtonDangerScaffoldProps;
  const rest = restProps(props, ButtonDangerOwned);
  return (
    <div
      className={['button-danger', p.className].filter(Boolean).join(' ')}
      data-element="root"
      data-size={p.size}
      data-variant={p.variant}
      aria-disabled={p.state === "disabled" ? 'true' : undefined}
      {...rest}
      style={p.style}
    >
      {p.iconEnd != null && (
        <span className="button-danger__container" data-element="container" style={{ ['--glyph' as string]: p.state === "focus" ? glyphUrl("x") : glyphUrlFor(p.iconEnd) } as React.CSSProperties} aria-hidden="true" />
      )}
      <span className="button-danger__button" data-element="button">
        {p.state === "focus" ? "Button" : (p.label)}
      </span>
      {p.iconEnd != null && (
        <span className="button-danger__container" data-element="container" style={{ ['--glyph' as string]: p.state === "focus" ? glyphUrl("x") : glyphUrlFor(p.iconEnd) } as React.CSSProperties} aria-hidden="true" />
      )}
    </div>
  );
}
