// Generated. Do not edit — regenerate with `specs react`.
import * as React from 'react';
import './styles.css';
import { type TextCodeProps } from './contract';
import { definedProps, restProps } from '../../_runtime';

export interface TextCodeScaffoldProps
  extends TextCodeProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof TextCodeProps | "className" | "style"> {
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const TextCodeOwned = [
  "text",
  "className",
  "style",
] as const;

export function TextCode(props: TextCodeScaffoldProps) {
  const p = definedProps(props) as TextCodeScaffoldProps;
  const rest = restProps(props, TextCodeOwned);
  return (
    <span
      className={['text-code', p.className].filter(Boolean).join(' ')}
      data-element="root"
      {...rest}
      style={p.style}
    >
      {p.text}
    </span>
  );
}
