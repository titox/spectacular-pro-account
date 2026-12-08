// Override of the generated scaffold: card fidelity fixes (see overrides.css).
import * as React from 'react';
import './styles.css';
import './overrides.css';
import { PricingCardDefaults, type PricingCardProps } from './contract';
import { definedProps, restProps } from '../../_runtime';
import { TextHeading } from '../TextHeading/scaffold';
import { TextPrice } from '../TextPrice/scaffold';
import { TextListItem } from '../TextListItem/scaffold';
import { TextList } from '../TextList/scaffold';
import { Button } from '../Button/component';

export interface PricingCardScaffoldProps
  extends PricingCardProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof PricingCardProps | "className" | "style"> {
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const PricingCardOwned = [
  "device",
  "variant",
  "className",
  "style",
] as const;

export function PricingCard(props: PricingCardScaffoldProps) {
  const p = { ...PricingCardDefaults, ...definedProps(props) } as PricingCardScaffoldProps;
  const rest = restProps(props, PricingCardOwned);
  return (
    <div
      className={['pricing-card', p.className].filter(Boolean).join(' ')}
      data-element="root"
      data-device={p.device}
      data-variant={p.variant}
      {...rest}
      style={p.style}
    >
      <div className="pricing-card__top" data-element="top">
        {!(p.device === "mobile") && (
          <TextHeading className="pricing-card__text-heading" data-element="textHeading" {...{ text: "Title" }} />
        )}
        {!(p.device === "mobile") && (
          <TextPrice className="pricing-card__text-price" data-element="textPrice" {...{ price: "50", currency: "$", label: "/ mo", size: "large" }} />
        )}
        {p.device === "mobile" && (
          <div className="pricing-card__title" data-element="title">
            <TextHeading className="pricing-card__text-heading" data-element="textHeading" {...{ text: "Title" }} />
            <TextPrice className="pricing-card__text-price" data-element="textPrice" {...{ price: "50", currency: "$", label: "/ mo", size: "large" }} {...{ size: "small" }} />
          </div>
        )}
        <TextList className="pricing-card__text-list" data-element="textList" {...{ hasTitle: false, density: "default" }} {...(p.device === "mobile" ? { density: "tight" } : {})} slot={<>
          <TextListItem text="List item" style={{ flexShrink: 0 }} />
          <TextListItem text="List item" style={{ flexShrink: 0 }} />
          <TextListItem text="List item" style={{ flexShrink: 0 }} />
          <TextListItem text="List item" style={{ flexShrink: 0 }} />
          <TextListItem text="List item" style={{ flexShrink: 0 }} />
        </>} />
      </div>
      <Button className="pricing-card__button" data-element="button" {...{ label: "Button", variant: "primary", state: "default", size: "medium" }} {...(p.variant === "brand" ? { variant: "neutral" } : {})} />
    </div>
  );
}
