// Generated. Do not edit — regenerate with `specs react`.
import * as React from 'react';
import './styles.css';
import { type TagToggleGroupProps } from './contract';
import { definedProps, restProps } from '../../_runtime';

export interface TagToggleGroupScaffoldProps
  extends TagToggleGroupProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof TagToggleGroupProps | "className" | "style"> {
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const TagToggleGroupOwned = [
  "slot",
  "className",
  "style",
] as const;

export function TagToggleGroup(props: TagToggleGroupScaffoldProps) {
  const p = definedProps(props) as TagToggleGroupScaffoldProps;
  const rest = restProps(props, TagToggleGroupOwned);
  return (
    <div
      className={['tag-toggle-group', p.className].filter(Boolean).join(' ')}
      data-element="root"
      {...rest}
      style={p.style}
    >
      {props.children}
    </div>
  );
}
