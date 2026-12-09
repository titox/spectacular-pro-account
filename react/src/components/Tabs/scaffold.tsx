// Generated. Do not edit — regenerate with `specs react`.
import * as React from 'react';
import './styles.css';
import { type TabsProps } from './contract';
import { definedProps, restProps } from '../../_runtime';

export interface TabsScaffoldProps
  extends TabsProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof TabsProps | "className" | "style"> {
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const TabsOwned = [
  "slot",
  "className",
  "style",
] as const;

export function Tabs(props: TabsScaffoldProps) {
  const p = definedProps(props) as TabsScaffoldProps;
  const rest = restProps(props, TabsOwned);
  return (
    <div
      className={['tabs', p.className].filter(Boolean).join(' ')}
      data-element="root"
      {...rest}
      style={p.style}
    >
      {props.children}
    </div>
  );
}
