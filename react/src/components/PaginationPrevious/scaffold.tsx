// Generated. Do not edit — regenerate with `specs react`.
import * as React from 'react';
import './styles.css';
import { PaginationPreviousDefaults, type PaginationPreviousProps } from './contract';
import { definedProps, restProps, glyphUrl } from '../../_runtime';

export interface PaginationPreviousScaffoldProps
  extends PaginationPreviousProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof PaginationPreviousProps | "className" | "style"> {
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const PaginationPreviousOwned = [
  "state",
  "className",
  "style",
] as const;

export function PaginationPrevious(props: PaginationPreviousScaffoldProps) {
  const p = { ...PaginationPreviousDefaults, ...definedProps(props) } as PaginationPreviousScaffoldProps;
  const rest = restProps(props, PaginationPreviousOwned);
  return (
    <div
      className={['pagination-previous', p.className].filter(Boolean).join(' ')}
      data-element="root"
      aria-disabled={p.state === "disabled" ? 'true' : undefined}
      {...rest}
      style={p.style}
    >
      <span className="pagination-previous__arrow-left" data-element="arrowLeft" style={{ ['--glyph' as string]: glyphUrl("arrow-left") } as React.CSSProperties} aria-hidden="true" />
      <span className="pagination-previous__previous" data-element="previous">
        Previous
      </span>
    </div>
  );
}
