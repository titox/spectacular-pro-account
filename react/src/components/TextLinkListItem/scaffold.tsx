// Generated. Do not edit — regenerate with `specs react`.
import * as React from 'react';
import './styles.css';
import { type TextLinkListItemProps } from './contract';
import { definedProps, restProps } from '../../_runtime';

export interface TextLinkListItemScaffoldProps
  extends TextLinkListItemProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof TextLinkListItemProps | "className" | "style"> {
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const TextLinkListItemOwned = [
  "text",
  "className",
  "style",
] as const;

export function TextLinkListItem(props: TextLinkListItemScaffoldProps) {
  const p = definedProps(props) as TextLinkListItemScaffoldProps;
  const rest = restProps(props, TextLinkListItemOwned);
  return (
    <span
      className={['text-link-list-item', p.className].filter(Boolean).join(' ')}
      data-element="root"
      {...rest}
      style={p.style}
    >
      {p.text}
    </span>
  );
}
