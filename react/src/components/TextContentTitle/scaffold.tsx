// Generated. Do not edit — regenerate with `specs react`.
import * as React from 'react';
import './styles.css';
import { TextContentTitleDefaults, type TextContentTitleProps } from './contract';
import { definedProps, restProps } from '../../_runtime';

export interface TextContentTitleScaffoldProps
  extends TextContentTitleProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof TextContentTitleProps | "className" | "style"> {
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const TextContentTitleOwned = [
  "align",
  "subtitle",
  "title",
  "className",
  "style",
] as const;

export function TextContentTitle(props: TextContentTitleScaffoldProps) {
  const p = { ...TextContentTitleDefaults, ...definedProps(props) } as TextContentTitleScaffoldProps;
  const rest = restProps(props, TextContentTitleOwned);
  return (
    <div
      className={['text-content-title', p.className].filter(Boolean).join(' ')}
      data-element="root"
      data-align={p.align}
      {...rest}
      style={p.style}
    >
      <span className="text-content-title__title" data-element="title">
        {p.title}
      </span>
      {p.subtitle != null && (
        <span className="text-content-title__subtitle" data-element="subtitle">
          {p.subtitle}
        </span>
      )}
    </div>
  );
}
