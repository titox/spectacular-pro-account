// Override of the generated scaffold (see overrides.css).
import * as React from 'react';
import './styles.css';
import './overrides.css';
import { PaginationPageDefaults, type PaginationPageProps } from './contract';
import { definedProps, restProps } from '../../_runtime';

export interface PaginationPageScaffoldProps
  extends PaginationPageProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof PaginationPageProps | "className" | "style"> {
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const PaginationPageOwned = [
  "state",
  "number",
  "className",
  "style",
] as const;

export function PaginationPage(props: PaginationPageScaffoldProps) {
  const p = { ...PaginationPageDefaults, ...definedProps(props) } as PaginationPageScaffoldProps;
  const rest = restProps(props, PaginationPageOwned);
  return (
    <div
      className={['pagination-page', p.className].filter(Boolean).join(' ')}
      data-element="root"
      data-state={p.state}
      {...rest}
      style={p.style}
    >
      <span className="pagination-page__1" data-element="1">
        {p.number}
      </span>
    </div>
  );
}
