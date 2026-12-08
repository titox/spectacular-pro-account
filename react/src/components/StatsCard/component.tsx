// Override of the generated scaffold: card fidelity fixes (see overrides.css).
import * as React from 'react';
import './styles.css';
import './overrides.css';
import { type StatsCardProps } from './contract';
import { definedProps, restProps, glyphUrlFor } from '../../_runtime';
import { TextHeading } from '../TextHeading/scaffold';
import { Text } from '../Text/scaffold';

export interface StatsCardScaffoldProps
  extends StatsCardProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof StatsCardProps | "className" | "style"> {
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const StatsCardOwned = [
  "icon",
  "className",
  "style",
] as const;

export function StatsCard(props: StatsCardScaffoldProps) {
  const p = definedProps(props) as StatsCardScaffoldProps;
  const rest = restProps(props, StatsCardOwned);
  return (
    <div
      className={['stats-card', p.className].filter(Boolean).join(' ')}
      data-element="root"
      {...rest}
      style={p.style}
    >
      <span className="stats-card__clock" data-element="clock" style={{ ['--glyph' as string]: glyphUrlFor(p.icon) } as React.CSSProperties} aria-hidden="true" />
      <div className="stats-card__review-body" data-element="reviewBody">
        <TextHeading className="stats-card__text-heading" data-element="textHeading" {...{ text: "100" }} />
        <Text className="stats-card__text" data-element="text" {...{ text: "Body text" }} />
      </div>
    </div>
  );
}
