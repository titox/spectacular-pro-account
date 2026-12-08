// Override of the generated scaffold: card fidelity fixes (see overrides.css).
import * as React from 'react';
import './styles.css';
import './overrides.css';
import { ProductInfoCardDefaults, type ProductInfoCardProps } from './contract';
import { definedProps, restProps } from '../../_runtime';

export interface ProductInfoCardScaffoldProps
  extends ProductInfoCardProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof ProductInfoCardProps | "className" | "style" | "body"> {
  body?: React.ReactNode;
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const ProductInfoCardOwned = [
  "showDescription",
  "body",
  "className",
  "style",
] as const;

export function ProductInfoCard(props: ProductInfoCardScaffoldProps) {
  const p = { ...ProductInfoCardDefaults, ...definedProps(props) } as ProductInfoCardScaffoldProps;
  const rest = restProps(props, ProductInfoCardOwned);
  return (
    <div
      className={['product-info-card', p.className].filter(Boolean).join(' ')}
      data-element="root"
      {...rest}
      style={p.style}
    >
      <div className="product-info-card__image" data-element="image">
      </div>
      <div className="product-info-card__body" data-element="body">
        {p.body}
      </div>
    </div>
  );
}
