// Generated. Do not edit — regenerate with `specs react`.
import * as React from 'react';
import './styles.css';
import { IconButtonDefaults, type IconButtonProps } from './contract';
import { definedProps, restProps, glyphUrl, glyphUrlFor } from '../../_runtime';

export interface IconButtonScaffoldProps
  extends IconButtonProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof IconButtonProps | "className" | "style"> {
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const IconButtonOwned = [
  "variant",
  "state",
  "size",
  "icon",
  "className",
  "style",
] as const;

export function IconButton(props: IconButtonScaffoldProps) {
  const p = { ...IconButtonDefaults, ...definedProps(props) } as IconButtonScaffoldProps;
  const rest = restProps(props, IconButtonOwned);
  return (
    <div
      className={['icon-button', p.className].filter(Boolean).join(' ')}
      data-element="root"
      data-size={p.size}
      data-variant={p.variant}
      aria-disabled={p.state === "disabled" ? 'true' : undefined}
      {...rest}
      style={p.style}
    >
      <span className="icon-button__container" data-element="container" style={{ ['--glyph' as string]: p.state === "focus" ? glyphUrl("star") : glyphUrlFor(p.icon) } as React.CSSProperties} aria-hidden="true" />
    </div>
  );
}
