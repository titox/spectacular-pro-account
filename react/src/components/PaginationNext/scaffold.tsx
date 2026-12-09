// Generated. Do not edit — regenerate with `specs react`.
import * as React from 'react';
import './styles.css';
import { PaginationNextDefaults, type PaginationNextProps } from './contract';
import { definedProps, restProps, glyphUrl } from '../../_runtime';

export interface PaginationNextScaffoldProps
  extends PaginationNextProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof PaginationNextProps | "className" | "style"> {
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const PaginationNextOwned = [
  "state",
  "className",
  "style",
] as const;

export function PaginationNext(props: PaginationNextScaffoldProps) {
  const p = { ...PaginationNextDefaults, ...definedProps(props) } as PaginationNextScaffoldProps;
  const rest = restProps(props, PaginationNextOwned);
  return (
    <div
      className={['pagination-next', p.className].filter(Boolean).join(' ')}
      data-element="root"
      aria-disabled={p.state === "disabled" ? 'true' : undefined}
      {...rest}
      style={p.style}
    >
      <span className="pagination-next__next" data-element="next">
        Next
      </span>
      <span className="pagination-next__arrow-right" data-element="arrowRight" style={{ ['--glyph' as string]: glyphUrl("arrow-right") } as React.CSSProperties} aria-hidden="true" />
    </div>
  );
}
