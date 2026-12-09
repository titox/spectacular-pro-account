// Generated. Do not edit — regenerate with `specs react`.
import * as React from 'react';
import './styles.css';
import { type TextTitlePageProps } from './contract';
import { definedProps, restProps } from '../../_runtime';

export interface TextTitlePageScaffoldProps
  extends TextTitlePageProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof TextTitlePageProps | "className" | "style"> {
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const TextTitlePageOwned = [
  "text",
  "className",
  "style",
] as const;

export function TextTitlePage(props: TextTitlePageScaffoldProps) {
  const p = definedProps(props) as TextTitlePageScaffoldProps;
  const rest = restProps(props, TextTitlePageOwned);
  return (
    <span
      className={['text-title-page', p.className].filter(Boolean).join(' ')}
      data-element="root"
      {...rest}
      style={p.style}
    >
      {p.text}
    </span>
  );
}
