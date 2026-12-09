// Generated. Do not edit — regenerate with `specs react`.
import * as React from 'react';
import './styles.css';
import { type TextLinkProps } from './contract';
import { definedProps, restProps } from '../../_runtime';

export interface TextLinkScaffoldProps
  extends TextLinkProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof TextLinkProps | "className" | "style"> {
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const TextLinkOwned = [
  "text",
  "className",
  "style",
] as const;

export function TextLink(props: TextLinkScaffoldProps) {
  const p = definedProps(props) as TextLinkScaffoldProps;
  const rest = restProps(props, TextLinkOwned);
  return (
    <span
      className={['text-link', p.className].filter(Boolean).join(' ')}
      data-element="root"
      {...rest}
      style={p.style}
    >
      {p.text}
    </span>
  );
}
