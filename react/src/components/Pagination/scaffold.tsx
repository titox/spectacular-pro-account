// Generated. Do not edit — regenerate with `specs react`.
import * as React from 'react';
import './styles.css';
import { type PaginationProps } from './contract';
import { definedProps, restProps } from '../../_runtime';
import { PaginationPrevious } from '../PaginationPrevious/scaffold';
import { PaginationList } from '../PaginationList/scaffold';
import { PaginationNext } from '../PaginationNext/scaffold';

export interface PaginationScaffoldProps
  extends PaginationProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof PaginationProps | "className" | "style"> {
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const PaginationOwned = [
  "className",
  "style",
] as const;

export function Pagination(props: PaginationScaffoldProps) {
  const p = definedProps(props) as PaginationScaffoldProps;
  const rest = restProps(props, PaginationOwned);
  return (
    <div
      className={['pagination', p.className].filter(Boolean).join(' ')}
      data-element="root"
      {...rest}
      style={p.style}
    >
      <PaginationPrevious className="pagination__pagination-previous" data-element="paginationPrevious" {...{ state: "disabled" }} />
      <PaginationList className="pagination__pagination-list" data-element="paginationList" />
      <PaginationNext className="pagination__pagination-next" data-element="paginationNext" {...{ state: "default" }} />
    </div>
  );
}
