// Generated. Do not edit — regenerate with `specs react`.
import * as React from 'react';
import './styles.css';
import { CardGridPricingDefaults, type CardGridPricingProps } from './contract';
import { definedProps, restProps } from '../../_runtime';
import { NavigationPillList } from '../NavigationPillList/scaffold';

export interface CardGridPricingScaffoldProps
  extends CardGridPricingProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof CardGridPricingProps | "className" | "style" | "cardGrid"> {
  cardGrid?: React.ReactNode;
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const CardGridPricingOwned = [
  "platform",
  "cardGrid",
  "className",
  "style",
] as const;

export function CardGridPricing(props: CardGridPricingScaffoldProps) {
  const p = { ...CardGridPricingDefaults, ...definedProps(props) } as CardGridPricingScaffoldProps;
  const rest = restProps(props, CardGridPricingOwned);
  return (
    <div
      className={['card-grid-pricing', p.className].filter(Boolean).join(' ')}
      data-element="root"
      data-platform={p.platform}
      {...rest}
      style={p.style}
    >
      <NavigationPillList className="card-grid-pricing__navigation-pill-list" data-element="navigationPillList" {...{ link2: true, link1: true, link7: true, link5: false, link3: false, link4: false, link6: false, direction: "row" }} />
      <div className="card-grid-pricing__card-grid" data-element="cardGrid">
        {p.cardGrid}
      </div>
    </div>
  );
}
