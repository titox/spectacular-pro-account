// Override of the generated scaffold (see overrides.css).
import * as React from 'react';
import './styles.css';
import './overrides.css';
import { NavigationButtonListDefaults, type NavigationButtonListProps } from './contract';
import { definedProps, restProps } from '../../_runtime';

export interface NavigationButtonListScaffoldProps
  extends NavigationButtonListProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof NavigationButtonListProps | "className" | "style"> {
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const NavigationButtonListOwned = [
  "direction",
  "link2",
  "link5",
  "link4",
  "link3",
  "link1",
  "slot",
  "className",
  "style",
] as const;

export function NavigationButtonList(props: NavigationButtonListScaffoldProps) {
  const p = { ...NavigationButtonListDefaults, ...definedProps(props) } as NavigationButtonListScaffoldProps;
  const rest = restProps(props, NavigationButtonListOwned);
  return (
    <div
      className={['navigation-button-list', p.className].filter(Boolean).join(' ')}
      data-element="root"
      data-direction={p.direction}
      {...rest}
      style={p.style}
    >
      {props.children}
    </div>
  );
}
