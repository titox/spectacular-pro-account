// Generated. Do not edit — regenerate with `specs react`.
import * as React from 'react';
import './styles.css';
import { type TextSubtitleProps } from './contract';
import { definedProps, restProps } from '../../_runtime';

export interface TextSubtitleScaffoldProps
  extends TextSubtitleProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof TextSubtitleProps | "className" | "style"> {
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const TextSubtitleOwned = [
  "text",
  "className",
  "style",
] as const;

export function TextSubtitle(props: TextSubtitleScaffoldProps) {
  const p = definedProps(props) as TextSubtitleScaffoldProps;
  const rest = restProps(props, TextSubtitleOwned);
  return (
    <span
      className={['text-subtitle', p.className].filter(Boolean).join(' ')}
      data-element="root"
      {...rest}
      style={p.style}
    >
      {p.text}
    </span>
  );
}
