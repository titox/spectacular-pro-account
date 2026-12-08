// Generated. Do not edit — regenerate with `specs react`.
import * as React from 'react';
import './styles.css';
import { CardDefaults, type CardProps } from './contract';
import { definedProps, restProps, glyphUrlFor } from '../../_runtime';

export interface CardScaffoldProps
  extends CardProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof CardProps | "className" | "style" | "body2"> {
  body2?: React.ReactNode;
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const CardOwned = [
  "assetType",
  "variant",
  "direction",
  "button",
  "heading",
  "body",
  "icon",
  "body2",
  "className",
  "style",
] as const;

export function Card(props: CardScaffoldProps) {
  const p = { ...CardDefaults, ...definedProps(props) } as CardScaffoldProps;
  const rest = restProps(props, CardOwned);
  return (
    <div
      className={['card', p.className].filter(Boolean).join(' ')}
      data-element="root"
      data-asset-type={p.assetType}
      data-direction={p.direction}
      data-variant={p.variant}
      {...rest}
      style={p.style}
    >
      {p.icon != null && (
        <span className="card__info" data-element="info" style={{ ['--glyph' as string]: glyphUrlFor(p.icon) } as React.CSSProperties} aria-hidden="true" />
      )}
      {p.assetType === "image" && (
        <div className="card__image" data-element="image">
        </div>
      )}
      <div className="card__body2" data-element="body2">
        {p.body2}
      </div>
    </div>
  );
}
