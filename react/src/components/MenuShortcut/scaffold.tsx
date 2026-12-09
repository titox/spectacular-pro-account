// Generated. Do not edit — regenerate with `specs react`.
import * as React from 'react';
import './styles.css';
import { type MenuShortcutProps } from './contract';
import { definedProps, restProps } from '../../_runtime';

export interface MenuShortcutScaffoldProps
  extends MenuShortcutProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof MenuShortcutProps | "className" | "style"> {
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const MenuShortcutOwned = [
  "shortcut",
  "className",
  "style",
] as const;

export function MenuShortcut(props: MenuShortcutScaffoldProps) {
  const p = definedProps(props) as MenuShortcutScaffoldProps;
  const rest = restProps(props, MenuShortcutOwned);
  return (
    <div
      className={['menu-shortcut', p.className].filter(Boolean).join(' ')}
      data-element="root"
      {...rest}
      style={p.style}
    >
      <span className="menu-shortcut__a" data-element="a">
        {p.shortcut}
      </span>
    </div>
  );
}
