// Hand-written entry point: emit uses this file in place of scaffold.tsx.
// The emitted dialog hard-codes its body props. This version lets a composition pass them.
import * as React from 'react';
import './styles.css';
import { type DialogProps } from './contract';
import { DialogBody, type DialogBodyOverrideProps } from '../DialogBody/component';

export interface DialogOverrideProps
  extends DialogProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof DialogProps> {
  bodyProps?: DialogBodyOverrideProps;
}

export function Dialog({ className, bodyProps, ...rest }: DialogOverrideProps) {
  return (
    <div className={['dialog', className].filter(Boolean).join(' ')} data-element="root" {...rest}>
      <DialogBody
        className="dialog__dialog-body"
        data-element="dialogBody"
        {...{ body: 'Body text', heading: 'Text Heading', dismissible: true, type: 'card' as const }}
        {...bodyProps}
      />
    </div>
  );
}
