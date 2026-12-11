// Generated. Do not edit — regenerate with `specs react`.
import * as React from 'react';
import './styles.css';
import { CardGridIconDefaults, type CardGridIconProps } from './contract';
import { definedProps, restProps } from '../../_runtime';
import { TextContentHeading } from '../TextContentHeading/component';

export interface CardGridIconScaffoldProps
  extends CardGridIconProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof CardGridIconProps | "className" | "style" | "cards"> {
  cards?: React.ReactNode;
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const CardGridIconOwned = [
  "platform",
  "cards",
  "className",
  "style",
] as const;

export function CardGridIcon(props: CardGridIconScaffoldProps) {
  const p = { ...CardGridIconDefaults, ...definedProps(props) } as CardGridIconScaffoldProps;
  const rest = restProps(props, CardGridIconOwned);
  return (
    <div
      className={['card-grid-icon', p.className].filter(Boolean).join(' ')}
      data-element="root"
      data-platform={p.platform}
      {...rest}
      style={p.style}
    >
      <TextContentHeading className="card-grid-icon__text-content-heading" data-element="textContentHeading" {...{ subheading: "Subheading", heading: "Heading", align: "start" }} />
      <div className="card-grid-icon__cards" data-element="cards">
        {p.cards}
      </div>
    </div>
  );
}
