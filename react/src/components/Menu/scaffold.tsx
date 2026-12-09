// Generated. Do not edit — regenerate with `specs react`.
import * as React from 'react';
import './styles.css';
import { type MenuProps } from './contract';
import { definedProps, restProps } from '../../_runtime';

export interface MenuScaffoldProps
  extends MenuProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof MenuProps | "className" | "style" | "slot"> {
  slot?: React.ReactNode;
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const MenuOwned = [
  "slot",
  "className",
  "style",
] as const;

export function Menu(props: MenuScaffoldProps) {
  const p = definedProps(props) as MenuScaffoldProps;
  const rest = restProps(props, MenuOwned);
  return (
    <div
      className={['menu', p.className].filter(Boolean).join(' ')}
      data-element="root"
      {...rest}
      style={p.style}
    >
      <div className="menu__slot" data-element="slot">
        {p.slot}
      </div>
    </div>
  );
}
