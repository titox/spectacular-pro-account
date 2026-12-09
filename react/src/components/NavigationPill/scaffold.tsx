// Generated. Do not edit — regenerate with `specs react`.
import * as React from 'react';
import './styles.css';
import { NavigationPillDefaults, type NavigationPillProps } from './contract';
import { definedProps, restProps } from '../../_runtime';

export interface NavigationPillScaffoldProps
  extends NavigationPillProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof NavigationPillProps | "className" | "style"> {
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const NavigationPillOwned = [
  "state",
  "label",
  "className",
  "style",
] as const;

export function NavigationPill(props: NavigationPillScaffoldProps) {
  const p = { ...NavigationPillDefaults, ...definedProps(props) } as NavigationPillScaffoldProps;
  const rest = restProps(props, NavigationPillOwned);
  return (
    <div
      className={['navigation-pill', p.className].filter(Boolean).join(' ')}
      data-element="root"
      aria-disabled={p.state === "disabled" ? 'true' : undefined}
      {...rest}
      style={p.style}
    >
      <span className="navigation-pill__title" data-element="title">
        {p.state === "disabled" ? "Link" : (p.state === "focus" ? "Link" : (p.label))}
      </span>
    </div>
  );
}
