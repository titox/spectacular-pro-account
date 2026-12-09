// Generated. Do not edit — regenerate with `specs react`.
import * as React from 'react';
import './styles.css';
import { type MenuHeaderProps } from './contract';
import { definedProps, restProps } from '../../_runtime';
import { TextSmall } from '../TextSmall/scaffold';
import { TextStrong } from '../TextStrong/component';

export interface MenuHeaderScaffoldProps
  extends MenuHeaderProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof MenuHeaderProps | "className" | "style"> {
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const MenuHeaderOwned = [
  "className",
  "style",
] as const;

export function MenuHeader(props: MenuHeaderScaffoldProps) {
  const p = definedProps(props) as MenuHeaderScaffoldProps;
  const rest = restProps(props, MenuHeaderOwned);
  return (
    <div
      className={['menu-header', p.className].filter(Boolean).join(' ')}
      data-element="root"
      {...rest}
      style={p.style}
    >
      <TextSmall className="menu-header__text-small" data-element="textSmall" {...{ text: "Heading" }} />
      <TextStrong className="menu-header__text-strong" data-element="textStrong" {...{ text: "Heading" }} />
    </div>
  );
}
