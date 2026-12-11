// Override of the generated scaffold: heading line height (see overrides.css).
import * as React from 'react';
import './styles.css';
import './overrides.css';
import { TextContentHeadingDefaults, type TextContentHeadingProps } from './contract';
import { definedProps, restProps } from '../../_runtime';

export interface TextContentHeadingScaffoldProps
  extends TextContentHeadingProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof TextContentHeadingProps | "className" | "style"> {
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const TextContentHeadingOwned = [
  "align",
  "heading",
  "subheading",
  "className",
  "style",
] as const;

export function TextContentHeading(props: TextContentHeadingScaffoldProps) {
  const p = { ...TextContentHeadingDefaults, ...definedProps(props) } as TextContentHeadingScaffoldProps;
  const rest = restProps(props, TextContentHeadingOwned);
  return (
    <div
      className={['text-content-heading', p.className].filter(Boolean).join(' ')}
      data-element="root"
      data-align={p.align}
      {...rest}
      style={p.style}
    >
      <span className="text-content-heading__heading" data-element="heading">
        {p.heading}
      </span>
      {p.subheading != null && (
        <span className="text-content-heading__subheading" data-element="subheading">
          {p.subheading}
        </span>
      )}
    </div>
  );
}
