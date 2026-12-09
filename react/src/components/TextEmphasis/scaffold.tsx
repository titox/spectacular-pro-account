// Generated. Do not edit — regenerate with `specs react`.
import * as React from 'react';
import './styles.css';
import { type TextEmphasisProps } from './contract';
import { definedProps, restProps } from '../../_runtime';

export interface TextEmphasisScaffoldProps
  extends TextEmphasisProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof TextEmphasisProps | "className" | "style"> {
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const TextEmphasisOwned = [
  "text",
  "className",
  "style",
] as const;

export function TextEmphasis(props: TextEmphasisScaffoldProps) {
  const p = definedProps(props) as TextEmphasisScaffoldProps;
  const rest = restProps(props, TextEmphasisOwned);
  return (
    <span
      className={['text-emphasis', p.className].filter(Boolean).join(' ')}
      data-element="root"
      {...rest}
      style={p.style}
    >
      {p.text}
    </span>
  );
}
