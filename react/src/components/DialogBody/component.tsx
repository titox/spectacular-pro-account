// Hand-written entry point: emit uses this file in place of scaffold.tsx.
// The emitted body never draws its heading and body props, and has no place for the
// action buttons. This version renders heading, body and actions into the slot that the
// type variant shows (slot for card, layer for sheet).
import * as React from 'react';
import './overrides.css';
import { DialogBody as DialogBodyScaffold, type DialogBodyScaffoldProps } from './scaffold';

export type { DialogBodyScaffoldProps } from './scaffold';

export interface DialogBodyOverrideProps extends DialogBodyScaffoldProps {
  /** Rendered under the text, e.g. a button group. */
  actions?: React.ReactNode;
}

export function DialogBody({ heading, body, actions, slot, layer, ...rest }: DialogBodyOverrideProps) {
  const content =
    heading != null || body != null || actions != null ? (
      <>
        {(heading != null || body != null) && (
          <div className="dialog-body__text" data-element="containerTextHeading">
            {heading != null && <p className="dialog-body__heading">{heading}</p>}
            {body != null && <p className="dialog-body__body">{body}</p>}
          </div>
        )}
        {actions}
      </>
    ) : undefined;
  return (
    <DialogBodyScaffold
      {...rest}
      slot={rest.type === 'sheet' ? slot : (content ?? slot)}
      layer={rest.type === 'sheet' ? (content ?? layer) : layer}
    />
  );
}
