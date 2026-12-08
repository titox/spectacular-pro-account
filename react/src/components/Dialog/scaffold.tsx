// Generated. Do not edit — regenerate with `specs react`.
import * as React from 'react';
import './styles.css';
import { type DialogProps } from './contract';
import { definedProps, restProps } from '../../_runtime';

export interface DialogScaffoldProps
  extends DialogProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof DialogProps | "className" | "style"> {
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const DialogOwned = [
  "className",
  "style",
] as const;

export function Dialog(props: DialogScaffoldProps) {
  const p = definedProps(props) as DialogScaffoldProps;
  const rest = restProps(props, DialogOwned);
  return (
    <div
      className={['dialog', p.className].filter(Boolean).join(' ')}
      data-element="root"
      {...rest}
      style={p.style}
    >
      <div className="dialog__dialog-body" data-element="dialogBody">
        {/* instance composition available with Pro */}
      </div>
    </div>
  );
}
