// Generated. Do not edit — regenerate with `specs react`.
import * as React from 'react';
import './styles.css';
import { type TextListItemProps } from './contract';
import { definedProps, restProps } from '../../_runtime';

export interface TextListItemScaffoldProps
  extends TextListItemProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof TextListItemProps | "className" | "style"> {
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const TextListItemOwned = [
  "text",
  "className",
  "style",
] as const;

export function TextListItem(props: TextListItemScaffoldProps) {
  const p = definedProps(props) as TextListItemScaffoldProps;
  const rest = restProps(props, TextListItemOwned);
  return (
    <span
      className={['text-list-item', p.className].filter(Boolean).join(' ')}
      data-element="root"
      {...rest}
      style={p.style}
    >
      {p.text}
    </span>
  );
}
