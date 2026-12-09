// Override of the generated scaffold (see overrides.css).
import * as React from 'react';
import './styles.css';
import './overrides.css';
import { TooltipDefaults, type TooltipProps } from './contract';
import { definedProps, restProps, glyphUrl } from '../../_runtime';

export interface TooltipScaffoldProps
  extends TooltipProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof TooltipProps | "className" | "style" | "slot"> {
  slot?: React.ReactNode;
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const TooltipOwned = [
  "placement",
  "title",
  "body",
  "hasBody",
  "slot",
  "className",
  "style",
] as const;

export function Tooltip(props: TooltipScaffoldProps) {
  const p = { ...TooltipDefaults, ...definedProps(props) } as TooltipScaffoldProps;
  const rest = restProps(props, TooltipOwned);
  return (
    <div
      className={['tooltip', p.className].filter(Boolean).join(' ')}
      data-element="root"
      data-placement={p.placement}
      {...rest}
      style={p.style}
    >
      <span className="tooltip__beak" data-element="beak" style={{ ['--glyph' as string]: glyphUrl("beak") } as React.CSSProperties} aria-hidden="true" />
      <span className="tooltip__beak-stroke" data-element="beakStroke" style={{ ['--glyph' as string]: glyphUrl("beak-stroke") } as React.CSSProperties} aria-hidden="true" />
      <div className="tooltip__slot" data-element="slot">
        {p.slot}
      </div>
    </div>
  );
}
