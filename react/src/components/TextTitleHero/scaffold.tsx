// Generated. Do not edit — regenerate with `specs react`.
import * as React from 'react';
import './styles.css';
import { type TextTitleHeroProps } from './contract';
import { definedProps, restProps } from '../../_runtime';

export interface TextTitleHeroScaffoldProps
  extends TextTitleHeroProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof TextTitleHeroProps | "className" | "style"> {
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const TextTitleHeroOwned = [
  "text",
  "className",
  "style",
] as const;

export function TextTitleHero(props: TextTitleHeroScaffoldProps) {
  const p = definedProps(props) as TextTitleHeroScaffoldProps;
  const rest = restProps(props, TextTitleHeroOwned);
  return (
    <span
      className={['text-title-hero', p.className].filter(Boolean).join(' ')}
      data-element="root"
      {...rest}
      style={p.style}
    >
      {p.text}
    </span>
  );
}
