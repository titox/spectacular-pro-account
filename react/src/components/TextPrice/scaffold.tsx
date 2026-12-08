// Generated. Do not edit — regenerate with `specs react`.
import * as React from 'react';
import './styles.css';
import { TextPriceDefaults, type TextPriceProps } from './contract';
import { definedProps, restProps } from '../../_runtime';

export interface TextPriceScaffoldProps
  extends TextPriceProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof TextPriceProps | "className" | "style"> {
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const TextPriceOwned = [
  "size",
  "price",
  "label",
  "currency",
  "className",
  "style",
] as const;

export function TextPrice(props: TextPriceScaffoldProps) {
  const p = { ...TextPriceDefaults, ...definedProps(props) } as TextPriceScaffoldProps;
  const rest = restProps(props, TextPriceOwned);
  return (
    <div
      className={['text-price', p.className].filter(Boolean).join(' ')}
      data-element="root"
      data-size={p.size}
      {...rest}
      style={p.style}
    >
      <div className="text-price__price" data-element="price">
        <span className="text-price__" data-element="">
          {p.currency}
        </span>
        <span className="text-price__50" data-element="50">
          {p.price}
        </span>
      </div>
      {p.label != null && (
        <span className="text-price__mo" data-element="mo">
          {p.label}
        </span>
      )}
    </div>
  );
}
