// Generated. Do not edit — regenerate with `specs react`.
import * as React from 'react';
import './styles.css';
import { DialogBodyDefaults, type DialogBodyProps } from './contract';
import { definedProps, restProps } from '../../_runtime';
import { IconButton } from '../IconButton/scaffold';

export interface DialogBodyScaffoldProps
  extends DialogBodyProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof DialogBodyProps | "className" | "style" | "slot" | "layer"> {
  slot?: React.ReactNode;
  layer?: React.ReactNode;
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const DialogBodyOwned = [
  "type",
  "dismissible",
  "body",
  "heading",
  "slot",
  "layer",
  "className",
  "style",
] as const;

export function DialogBody(props: DialogBodyScaffoldProps) {
  const p = { ...DialogBodyDefaults, ...definedProps(props) } as DialogBodyScaffoldProps;
  const rest = restProps(props, DialogBodyOwned);
  return (
    <div
      className={['dialog-body', p.className].filter(Boolean).join(' ')}
      data-element="root"
      data-type={p.type}
      {...rest}
      style={p.style}
    >
      <div className="dialog-body__slot" data-element="slot">
        {p.slot}
      </div>
      {p.type === "sheet" && (
        <div className="dialog-body__layer" data-element="layer">
          {p.layer}
        </div>
      )}
      {p.dismissible && (
        <IconButton className="dialog-body__icon-button" data-element="iconButton" {...{ icon: "x", variant: "subtle", state: "default", size: "small" }} />
      )}
    </div>
  );
}
