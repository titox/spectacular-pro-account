// Generated. Do not edit — regenerate with `specs react`.
import * as React from 'react';
import './styles.css';
import { type TextHeadingProps } from './contract';
import { definedProps, restProps } from '../../_runtime';

export interface TextHeadingScaffoldProps
  extends TextHeadingProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof TextHeadingProps | "className" | "style"> {
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const TextHeadingOwned = [
  "text",
  "className",
  "style",
] as const;

export function TextHeading(props: TextHeadingScaffoldProps) {
  const p = definedProps(props) as TextHeadingScaffoldProps;
  const rest = restProps(props, TextHeadingOwned);
  return (
    <span
      className={['text-heading', p.className].filter(Boolean).join(' ')}
      data-element="root"
      {...rest}
      style={p.style}
    >
      {p.text}
    </span>
  );
}
