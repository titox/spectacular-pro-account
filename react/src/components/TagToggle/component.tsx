// Hand-written entry point: emit uses this file in place of scaffold.tsx.
// The emit draws the "on" look for every state and always draws the check box. This version
// marks the state on the root (overrides.css styles "off") and shows the check only when on.
import * as React from 'react';
import './overrides.css';
import './styles.css';
import { TagToggleDefaults, type TagToggleProps } from './contract';
import { definedProps, restProps, glyphUrlFor } from '../../_runtime';

export type { TagToggleScaffoldProps } from './scaffold';

export interface TagToggleOverrideProps
  extends TagToggleProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof TagToggleProps | 'className' | 'style'> {
  className?: string;
  style?: React.CSSProperties;
}

const Owned = ['state', 'icon', 'label', 'className', 'style'] as const;

export function TagToggle(props: TagToggleOverrideProps) {
  const p = { ...TagToggleDefaults, ...definedProps(props) } as TagToggleOverrideProps;
  const rest = restProps(props, Owned);
  const on = String(p.state).toLowerCase() === 'on';
  return (
    <div
      className={['tag-toggle', p.className].filter(Boolean).join(' ')}
      data-element="root"
      data-state={on ? 'on' : 'off'}
      {...rest}
      style={p.style}
    >
      {on && (
        <span className="tag-toggle__check" data-element="check" style={{ ['--glyph' as string]: glyphUrlFor(p.icon ?? 'check') } as React.CSSProperties} aria-hidden="true" />
      )}
      <span className="tag-toggle__title" data-element="title">{p.label}</span>
    </div>
  );
}
