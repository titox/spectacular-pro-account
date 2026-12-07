// Hand-written entry point: emit uses this file in place of scaffold.tsx.
// The emitted group renders no children and the emit drops the slot's example content.
// This version renders its children, or the seven example toggles from Figma (first on).
import * as React from 'react';
import './styles.css';
import { TagToggle } from '../TagToggle/component';
import { type TagToggleGroupProps } from './contract';
import { definedProps } from '../../_runtime';

export type { TagToggleGroupScaffoldProps } from './scaffold';

export interface TagToggleGroupOverrideProps
  extends TagToggleGroupProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof TagToggleGroupProps> {
  /** Labels of the toggles shown when no children are given. */
  labels?: string[];
}

const DEFAULT_LABELS = Array.from({ length: 7 }, () => 'Label');

export function TagToggleGroup(props: TagToggleGroupOverrideProps) {
  const { className, labels = DEFAULT_LABELS, children, slot, ...rest } = definedProps(props) as TagToggleGroupOverrideProps;
  return (
    <div
      className={['tag-toggle-group', className].filter(Boolean).join(' ')}
      data-element="root"
      {...rest}
    >
      {children ?? slot ?? labels.map((label, i) => <TagToggle key={i} state={i === 0 ? 'on' : 'off'} label={label} />)}
    </div>
  );
}
