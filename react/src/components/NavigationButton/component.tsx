// Override of the generated scaffold (see overrides.css).
import * as React from 'react';
import './styles.css';
import './overrides.css';
import { NavigationButtonDefaults, type NavigationButtonProps } from './contract';
import { definedProps, restProps, glyphUrlFor } from '../../_runtime';

export interface NavigationButtonScaffoldProps
  extends NavigationButtonProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof NavigationButtonProps | "className" | "style"> {
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const NavigationButtonOwned = [
  "state",
  "direction",
  "type",
  "label",
  "icon",
  "className",
  "style",
] as const;

export function NavigationButton(props: NavigationButtonScaffoldProps) {
  const p = { ...NavigationButtonDefaults, ...definedProps(props) } as NavigationButtonScaffoldProps;
  const rest = restProps(props, NavigationButtonOwned);
  return (
    <div
      className={['navigation-button', p.className].filter(Boolean).join(' ')}
      data-element="root"
      data-direction={p.direction}
      data-state={p.state}
      data-type={p.type}
      {...rest}
      style={p.style}
    >
      {p.icon != null && (
        <span className="navigation-button__star" data-element="star" style={{ ['--glyph' as string]: glyphUrlFor(p.icon) } as React.CSSProperties} aria-hidden="true" />
      )}
      {p.label != null && (
        <span className="navigation-button__label" data-element="label">
          {p.label}
        </span>
      )}
    </div>
  );
}
