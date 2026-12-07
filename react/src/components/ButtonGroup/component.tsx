// Hand-written entry point: emit uses this file in place of scaffold.tsx.
// The emitted group draws the end button twice with the label "Button". This version
// draws a start and an end button and takes their labels as props.
import * as React from 'react';
import './overrides.css';
import './styles.css';
import { Button } from '../Button/component';
import { ButtonGroupDefaults, type ButtonGroupProps } from './contract';
import { definedProps } from '../../_runtime';

export type { ButtonGroupScaffoldProps } from './scaffold';

export interface ButtonGroupOverrideProps
  extends ButtonGroupProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof ButtonGroupProps> {
  startLabel?: string;
  endLabel?: string;
  /** The start button is plain text by default, bordered (`neutral`) inside dialogs. */
  startVariant?: 'subtle' | 'neutral';
}

export function ButtonGroup(props: ButtonGroupOverrideProps) {
  const { startLabel = 'Button', endLabel = 'Button', startVariant = 'subtle', className, align, buttonStart, buttonEnd, ...rest } = props;
  const p = { ...ButtonGroupDefaults, ...(definedProps({ align, buttonStart, buttonEnd }) as ButtonGroupProps) };
  return (
    <div
      className={['button-group', className].filter(Boolean).join(' ')}
      data-element="root"
      data-align={p.align}
      {...rest}
    >
      {p.buttonStart && (
        <Button className="button-group__button" data-element="button" label={startLabel} variant={startVariant} state="default" size="medium" />
      )}
      {p.buttonEnd && (
        <Button className="button-group__button" data-element="button" label={endLabel} variant="primary" state="default" size="medium" />
      )}
    </div>
  );
}
