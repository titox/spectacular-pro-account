// Generated. Do not edit — regenerate with `specs react`.
import * as React from 'react';
import './styles.css';
import { PageProductDefaults, type PageProductProps } from './contract';
import { definedProps, restProps } from '../../_runtime';
import { IconButton } from '../IconButton/scaffold';

export interface PageProductScaffoldProps
  extends PageProductProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof PageProductProps | "className" | "style" | "column"> {
  column?: React.ReactNode;
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const PageProductOwned = [
  "platform",
  "column",
  "className",
  "style",
] as const;

export function PageProduct(props: PageProductScaffoldProps) {
  const p = { ...PageProductDefaults, ...definedProps(props) } as PageProductScaffoldProps;
  const rest = restProps(props, PageProductOwned);
  return (
    <div
      className={['page-product', p.className].filter(Boolean).join(' ')}
      data-element="root"
      data-platform={p.platform}
      {...rest}
      style={p.style}
    >
      <div className="page-product__section" data-element="section">
        <div className="page-product__image" data-element="image">
        </div>
        <div className="page-product__column" data-element="column">
          {p.column}
        </div>
        <IconButton className="page-product__icon-button" data-element="iconButton" {...{ icon: "heart", variant: "primary", state: "default", size: "small" }} />
      </div>
    </div>
  );
}
