// Generated. Do not edit — regenerate with `specs react`.
import * as React from 'react';
import './styles.css';
import { TagToggleDefaults, type TagToggleProps } from './contract';
import { definedProps, restProps, glyphUrlFor } from '../../_runtime';

export interface TagToggleScaffoldProps
  extends TagToggleProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof TagToggleProps | "className" | "style"> {
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const TagToggleOwned = [
  "state",
  "icon",
  "label",
  "className",
  "style",
] as const;

export function TagToggle(props: TagToggleScaffoldProps) {
  const p = { ...TagToggleDefaults, ...definedProps(props) } as TagToggleScaffoldProps;
  const rest = restProps(props, TagToggleOwned);
  return (
    <div
      className={['tag-toggle', p.className].filter(Boolean).join(' ')}
      data-element="root"
      {...rest}
      style={p.style}
    >
      {p.icon != null && (
        <span className="tag-toggle__check" data-element="check" style={{ ['--glyph' as string]: glyphUrlFor(p.icon) } as React.CSSProperties} aria-hidden="true" />
      )}
      <span className="tag-toggle__title" data-element="title">
        {p.label}
      </span>
    </div>
  );
}
