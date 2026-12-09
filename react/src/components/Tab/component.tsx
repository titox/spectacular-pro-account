// Override of the generated scaffold (see overrides.css).
import * as React from 'react';
import './styles.css';
import './overrides.css';
import { TabDefaults, type TabProps } from './contract';
import { definedProps, restProps } from '../../_runtime';

export interface TabScaffoldProps
  extends TabProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof TabProps | "className" | "style"> {
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const TabOwned = [
  "state",
  "active",
  "label",
  "className",
  "style",
] as const;

export function Tab(props: TabScaffoldProps) {
  const p = { ...TabDefaults, ...definedProps(props) } as TabScaffoldProps;
  const rest = restProps(props, TabOwned);
  return (
    <div
      className={['tab', p.className].filter(Boolean).join(' ')}
      data-element="root"
      data-active={p.active}
      {...rest}
      style={p.style}
    >
      <span className="tab__label" data-element="label">
        {p.label}
      </span>
    </div>
  );
}
