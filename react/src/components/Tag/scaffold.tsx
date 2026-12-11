// Generated. Do not edit — regenerate with `specs react`.
import * as React from 'react';
import './styles.css';
import { TagDefaults, type TagProps } from './contract';
import { definedProps, restProps, glyphUrl } from '../../_runtime';

export interface TagScaffoldProps
  extends TagProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof TagProps | "className" | "style"> {
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const TagOwned = [
  "scheme",
  "state",
  "variant",
  "removable",
  "label",
  "className",
  "style",
] as const;

export function Tag(props: TagScaffoldProps) {
  const p = { ...TagDefaults, ...definedProps(props) } as TagScaffoldProps;
  const rest = restProps(props, TagOwned);
  return (
    <div
      className={['tag', p.className].filter(Boolean).join(' ')}
      data-element="root"
      data-scheme={p.scheme}
      data-variant={p.variant}
      {...rest}
      style={p.style}
    >
      <span className="tag__tag" data-element="tag">
        {p.label}
      </span>
      {p.removable && (
        <span className="tag__container" data-element="container" style={{ ['--glyph' as string]: glyphUrl("x") } as React.CSSProperties} aria-hidden="true" />
      )}
    </div>
  );
}
