// Generated. Do not edit — regenerate with `specs react`.
import * as React from 'react';
import './styles.css';
import { type PaginationGapProps } from './contract';
import { definedProps, restProps } from '../../_runtime';

export interface PaginationGapScaffoldProps
  extends PaginationGapProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof PaginationGapProps | "className" | "style"> {
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const PaginationGapOwned = [
  "className",
  "style",
] as const;

export function PaginationGap(props: PaginationGapScaffoldProps) {
  const p = definedProps(props) as PaginationGapScaffoldProps;
  const rest = restProps(props, PaginationGapOwned);
  return (
    <div
      className={['pagination-gap', p.className].filter(Boolean).join(' ')}
      data-element="root"
      {...rest}
      style={p.style}
    >
      <span className="pagination-gap__" data-element="">
        ...
      </span>
    </div>
  );
}
