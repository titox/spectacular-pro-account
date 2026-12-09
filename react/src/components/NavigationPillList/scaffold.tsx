// Generated. Do not edit — regenerate with `specs react`.
import * as React from 'react';
import './styles.css';
import { NavigationPillListDefaults, type NavigationPillListProps } from './contract';
import { definedProps, restProps } from '../../_runtime';

export interface NavigationPillListScaffoldProps
  extends NavigationPillListProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof NavigationPillListProps | "className" | "style" | "slot" | "slot2"> {
  slot?: React.ReactNode;
  slot2?: React.ReactNode;
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const NavigationPillListOwned = [
  "direction",
  "link6",
  "link2",
  "link5",
  "link4",
  "link3",
  "link1",
  "link7",
  "slot",
  "slot2",
  "className",
  "style",
] as const;

export function NavigationPillList(props: NavigationPillListScaffoldProps) {
  const p = { ...NavigationPillListDefaults, ...definedProps(props) } as NavigationPillListScaffoldProps;
  const rest = restProps(props, NavigationPillListOwned);
  return (
    <div
      className={['navigation-pill-list', p.className].filter(Boolean).join(' ')}
      data-element="root"
      data-direction={p.direction}
      {...rest}
      style={p.style}
    >
      {p.direction === "column" && (
        <div className="navigation-pill-list__slot2" data-element="slot2">
          {p.slot2}
        </div>
      )}
      <div className="navigation-pill-list__slot" data-element="slot">
        {p.slot}
      </div>
    </div>
  );
}
