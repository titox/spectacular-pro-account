// Override of the generated scaffold: Semi Bold must be weight 600, the free-tier emit writes 700.
import * as React from 'react';
import './styles.css';
import './overrides.css';
import { type TextStrongProps } from './contract';
import { definedProps, restProps } from '../../_runtime';

export interface TextStrongScaffoldProps
  extends TextStrongProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof TextStrongProps | "className" | "style"> {
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const TextStrongOwned = [
  "text",
  "className",
  "style",
] as const;

export function TextStrong(props: TextStrongScaffoldProps) {
  const p = definedProps(props) as TextStrongScaffoldProps;
  const rest = restProps(props, TextStrongOwned);
  return (
    <span
      className={['text-strong', p.className].filter(Boolean).join(' ')}
      data-element="root"
      {...rest}
      style={p.style}
    >
      {p.text}
    </span>
  );
}
