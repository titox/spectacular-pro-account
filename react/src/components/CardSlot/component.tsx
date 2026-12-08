// Override of the generated scaffold: card fidelity fixes (see overrides.css).
import * as React from 'react';
import './styles.css';
import './overrides.css';
import { type CardSlotProps } from './contract';
import { definedProps, restProps } from '../../_runtime';

export interface CardSlotScaffoldProps
  extends CardSlotProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof CardSlotProps | "className" | "style" | "slot"> {
  slot?: React.ReactNode;
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const CardSlotOwned = [
  "slot",
  "className",
  "style",
] as const;

export function CardSlot(props: CardSlotScaffoldProps) {
  const p = definedProps(props) as CardSlotScaffoldProps;
  const rest = restProps(props, CardSlotOwned);
  return (
    <div
      className={['card-slot', p.className].filter(Boolean).join(' ')}
      data-element="root"
      {...rest}
      style={p.style}
    >
      <div className="card-slot__slot" data-element="slot">
        {p.slot}
      </div>
    </div>
  );
}
