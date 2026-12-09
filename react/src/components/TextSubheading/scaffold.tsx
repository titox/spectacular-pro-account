// Generated. Do not edit — regenerate with `specs react`.
import * as React from 'react';
import './styles.css';
import { type TextSubheadingProps } from './contract';
import { definedProps, restProps } from '../../_runtime';

export interface TextSubheadingScaffoldProps
  extends TextSubheadingProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof TextSubheadingProps | "className" | "style"> {
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const TextSubheadingOwned = [
  "text",
  "className",
  "style",
] as const;

export function TextSubheading(props: TextSubheadingScaffoldProps) {
  const p = definedProps(props) as TextSubheadingScaffoldProps;
  const rest = restProps(props, TextSubheadingOwned);
  return (
    <span
      className={['text-subheading', p.className].filter(Boolean).join(' ')}
      data-element="root"
      {...rest}
      style={p.style}
    >
      {p.text}
    </span>
  );
}
