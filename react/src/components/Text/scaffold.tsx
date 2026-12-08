// Generated. Do not edit — regenerate with `specs react`.
import * as React from 'react';
import './styles.css';
import { type TextProps } from './contract';
import { definedProps, restProps } from '../../_runtime';

export interface TextScaffoldProps
  extends TextProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof TextProps | "className" | "style"> {
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const TextOwned = [
  "text",
  "className",
  "style",
] as const;

export function Text(props: TextScaffoldProps) {
  const p = definedProps(props) as TextScaffoldProps;
  const rest = restProps(props, TextOwned);
  return (
    <span
      className={['text', p.className].filter(Boolean).join(' ')}
      data-element="root"
      {...rest}
      style={p.style}
    >
      {p.text}
    </span>
  );
}
