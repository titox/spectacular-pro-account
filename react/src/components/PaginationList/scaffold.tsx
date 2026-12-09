// Generated. Do not edit — regenerate with `specs react`.
import * as React from 'react';
import './styles.css';
import { type PaginationListProps } from './contract';
import { definedProps, restProps } from '../../_runtime';

export interface PaginationListScaffoldProps
  extends PaginationListProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof PaginationListProps | "className" | "style"> {
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const PaginationListOwned = [
  "slot",
  "className",
  "style",
] as const;

export function PaginationList(props: PaginationListScaffoldProps) {
  const p = definedProps(props) as PaginationListScaffoldProps;
  const rest = restProps(props, PaginationListOwned);
  return (
    <div
      className={['pagination-list', p.className].filter(Boolean).join(' ')}
      data-element="root"
      {...rest}
      style={p.style}
    >
      {props.children}
    </div>
  );
}
