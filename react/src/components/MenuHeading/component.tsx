// Override of the generated scaffold (see overrides.css).
import * as React from 'react';
import './styles.css';
import './overrides.css';
import { type MenuHeadingProps } from './contract';
import { definedProps, restProps } from '../../_runtime';
import { TextStrong } from '../TextStrong/component';

export interface MenuHeadingScaffoldProps
  extends MenuHeadingProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof MenuHeadingProps | "className" | "style"> {
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const MenuHeadingOwned = [
  "className",
  "style",
] as const;

export function MenuHeading(props: MenuHeadingScaffoldProps) {
  const p = definedProps(props) as MenuHeadingScaffoldProps;
  const rest = restProps(props, MenuHeadingOwned);
  return (
    <div
      className={['menu-heading', p.className].filter(Boolean).join(' ')}
      data-element="root"
      {...rest}
      style={p.style}
    >
      <TextStrong className="menu-heading__text-strong" data-element="textStrong" {...{ text: "Heading" }} />
    </div>
  );
}
