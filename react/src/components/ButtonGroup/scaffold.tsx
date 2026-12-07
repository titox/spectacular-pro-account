// Generated. Do not edit — regenerate with `specs react`.
import * as React from 'react';
import './styles.css';
import { ButtonGroupDefaults, type ButtonGroupProps } from './contract';
import { definedProps, restProps } from '../../_runtime';
import { Button } from '../Button/component';

export interface ButtonGroupScaffoldProps
  extends ButtonGroupProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof ButtonGroupProps | "className" | "style"> {
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const ButtonGroupOwned = [
  "align",
  "buttonStart",
  "buttonEnd",
  "className",
  "style",
] as const;

export function ButtonGroup(props: ButtonGroupScaffoldProps) {
  const p = { ...ButtonGroupDefaults, ...definedProps(props) } as ButtonGroupScaffoldProps;
  const rest = restProps(props, ButtonGroupOwned);
  return (
    <div
      className={['button-group', p.className].filter(Boolean).join(' ')}
      data-element="root"
      data-align={p.align}
      {...rest}
      style={p.style}
    >
      {p.buttonEnd && (
        <Button className="button-group__button" data-element="button" {...{ label: "Button", variant: "primary", state: "default", size: "medium" }} />
      )}
      {p.buttonEnd && (
        <Button className="button-group__button" data-element="button" {...{ label: "Button", variant: "primary", state: "default", size: "medium" }} />
      )}
    </div>
  );
}
