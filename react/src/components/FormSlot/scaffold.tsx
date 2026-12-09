// Generated. Do not edit — regenerate with `specs react`.
import * as React from 'react';
import './styles.css';
import { type FormSlotProps } from './contract';
import { definedProps, restProps } from '../../_runtime';

export interface FormSlotScaffoldProps
  extends FormSlotProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof FormSlotProps | "className" | "style" | "slot"> {
  slot?: React.ReactNode;
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const FormSlotOwned = [
  "slot",
  "className",
  "style",
] as const;

export function FormSlot(props: FormSlotScaffoldProps) {
  const p = definedProps(props) as FormSlotScaffoldProps;
  const rest = restProps(props, FormSlotOwned);
  return (
    <div
      className={['form-slot', p.className].filter(Boolean).join(' ')}
      data-element="root"
      {...rest}
      style={p.style}
    >
      <div className="form-slot__slot" data-element="slot">
        {p.slot}
      </div>
    </div>
  );
}
