// Generated. Do not edit — regenerate with `specs react`.
import * as React from 'react';
import './styles.css';
import { MenuItemDefaults, type MenuItemProps } from './contract';
import { definedProps, restProps, glyphUrlFor } from '../../_runtime';
import { MenuShortcut } from '../MenuShortcut/scaffold';

export interface MenuItemScaffoldProps
  extends MenuItemProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof MenuItemProps | "className" | "style"> {
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const MenuItemOwned = [
  "state",
  "icon",
  "hasShortcut",
  "label",
  "description",
  "className",
  "style",
] as const;

export function MenuItem(props: MenuItemScaffoldProps) {
  const p = { ...MenuItemDefaults, ...definedProps(props) } as MenuItemScaffoldProps;
  const rest = restProps(props, MenuItemOwned);
  return (
    <div
      className={['menu-item', p.className].filter(Boolean).join(' ')}
      data-element="root"
      aria-disabled={p.state === "disabled" ? 'true' : undefined}
      {...rest}
      style={p.style}
    >
      {p.icon != null && (
        <span className="menu-item__star" data-element="star" style={{ ['--glyph' as string]: glyphUrlFor(p.icon) } as React.CSSProperties} aria-hidden="true" />
      )}
      <div className="menu-item__body" data-element="body">
        <div className="menu-item__row" data-element="row">
          <span className="menu-item__label" data-element="label">
            {p.label}
          </span>
          {p.hasShortcut && (
            <MenuShortcut className="menu-item__menu-shortcut" data-element="menuShortcut" {...{ shortcut: "⇧A" }} />
          )}
        </div>
        {p.description != null && (
          <span className="menu-item__description" data-element="description">
            {p.description}
          </span>
        )}
      </div>
    </div>
  );
}
