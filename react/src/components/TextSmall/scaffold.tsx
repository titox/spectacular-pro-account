// Generated. Do not edit — regenerate with `specs react`.
import * as React from 'react';
import './styles.css';
import { type TextSmallProps } from './contract';
import { definedProps, restProps } from '../../_runtime';

export interface TextSmallScaffoldProps
  extends TextSmallProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof TextSmallProps | "className" | "style"> {
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const TextSmallOwned = [
  "text",
  "className",
  "style",
] as const;

export function TextSmall(props: TextSmallScaffoldProps) {
  const p = definedProps(props) as TextSmallScaffoldProps;
  const rest = restProps(props, TextSmallOwned);
  return (
    <span
      className={['text-small', p.className].filter(Boolean).join(' ')}
      data-element="root"
      {...rest}
      style={p.style}
    >
      {p.text}
    </span>
  );
}
