// Generated. Do not edit — regenerate with `specs react`.
import * as React from 'react';
import './styles.css';
import { type MenuSeparatorProps } from './contract';
import { definedProps, restProps } from '../../_runtime';

export interface MenuSeparatorScaffoldProps
  extends MenuSeparatorProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof MenuSeparatorProps | "className" | "style"> {
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const MenuSeparatorOwned = [
  "className",
  "style",
] as const;

export function MenuSeparator(props: MenuSeparatorScaffoldProps) {
  const p = definedProps(props) as MenuSeparatorScaffoldProps;
  const rest = restProps(props, MenuSeparatorOwned);
  return (
    <div
      className={['menu-separator', p.className].filter(Boolean).join(' ')}
      data-element="root"
      {...rest}
      style={p.style}
    >
      <div className="menu-separator__rule" data-element="rule">
      </div>
    </div>
  );
}
