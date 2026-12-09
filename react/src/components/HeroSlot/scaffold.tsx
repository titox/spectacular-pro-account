// Generated. Do not edit — regenerate with `specs react`.
import * as React from 'react';
import './styles.css';
import { HeroSlotDefaults, type HeroSlotProps } from './contract';
import { definedProps, restProps } from '../../_runtime';

export interface HeroSlotScaffoldProps
  extends HeroSlotProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof HeroSlotProps | "className" | "style" | "slot"> {
  slot?: React.ReactNode;
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const HeroSlotOwned = [
  "platform",
  "slot",
  "className",
  "style",
] as const;

export function HeroSlot(props: HeroSlotScaffoldProps) {
  const p = { ...HeroSlotDefaults, ...definedProps(props) } as HeroSlotScaffoldProps;
  const rest = restProps(props, HeroSlotOwned);
  return (
    <div
      className={['hero-slot', p.className].filter(Boolean).join(' ')}
      data-element="root"
      data-platform={p.platform}
      {...rest}
      style={p.style}
    >
      <div className="hero-slot__slot" data-element="slot">
        {p.slot}
      </div>
    </div>
  );
}
