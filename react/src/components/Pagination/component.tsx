// Override of the generated scaffold: the emit leaves the page list empty; Figma shows pages 1, 2, 3, a gap, 67 and 68.
import * as React from 'react';
import './styles.css';
import './overrides.css';
import { type PaginationProps } from './contract';
import { definedProps, restProps } from '../../_runtime';
import { PaginationPrevious } from '../PaginationPrevious/scaffold';
import { PaginationList } from '../PaginationList/scaffold';
import { PaginationPage } from '../PaginationPage/component';
import { PaginationGap } from '../PaginationGap/scaffold';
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
      <PaginationList className="pagination__pagination-list" data-element="paginationList">
        <PaginationPage number="1" state="current" style={{ flexShrink: '0' }} />
        <PaginationPage number="2" state="default" style={{ flexShrink: '0' }} />
        <PaginationPage number="3" state="default" style={{ flexShrink: '0' }} />
        <PaginationGap style={{ flexShrink: '0' }} />
        <PaginationPage number="67" state="default" style={{ flexShrink: '0' }} />
        <PaginationPage number="68" state="default" style={{ flexShrink: '0' }} />
      </PaginationList>
      <PaginationNext className="pagination__pagination-next" data-element="paginationNext" {...{ state: "default" }} />
    </div>
  );
}
