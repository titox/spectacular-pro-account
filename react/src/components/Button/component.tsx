// Hand-written entry point: emit uses this file in place of scaffold.tsx.
// The emit records the loading icon as "x" and never shows the icon slots. This version
// shows the loader icon before the label while loading, and no icon after it.
import * as React from 'react';
import './overrides.css';
import './styles.css';
import { ButtonDefaults, type ButtonProps } from './contract';
import { definedProps, restProps, glyphUrl } from '../../_runtime';

export type { ButtonScaffoldProps } from './scaffold';

export interface ButtonOverrideProps
  extends ButtonProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof ButtonProps | 'className' | 'style'> {
  className?: string;
  style?: React.CSSProperties;
}

const Owned = ['variant', 'state', 'size', 'label', 'iconEnd', 'iconStart', 'className', 'style'] as const;

export function Button(props: ButtonOverrideProps) {
  const p = { ...ButtonDefaults, ...definedProps(props) } as ButtonOverrideProps;
  const rest = restProps(props, Owned);
  const loading = p.state === 'loading';
  return (
    <div
      className={['button', p.className].filter(Boolean).join(' ')}
      data-element="root"
      data-size={p.size}
      data-variant={p.variant}
      data-state={p.state}
      aria-disabled={p.state === 'disabled' ? 'true' : undefined}
      aria-busy={loading ? 'true' : undefined}
      {...rest}
      style={p.style}
    >
      {loading && (
        <span className="button__container" data-element="container" style={{ ['--glyph' as string]: glyphUrl('loader') } as React.CSSProperties} aria-hidden="true" />
      )}
      <span className="button__button" data-element="button">
        {loading ? 'Button' : p.label}
      </span>
    </div>
  );
}
