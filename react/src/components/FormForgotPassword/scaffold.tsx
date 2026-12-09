// Generated. Do not edit — regenerate with `specs react`.
import * as React from 'react';
import './styles.css';
import { type FormForgotPasswordProps } from './contract';
import { definedProps, restProps } from '../../_runtime';
import { InputField } from '../InputField/component';
import { ButtonGroup } from '../ButtonGroup/component';

export interface FormForgotPasswordScaffoldProps
  extends FormForgotPasswordProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof FormForgotPasswordProps | "className" | "style"> {
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const FormForgotPasswordOwned = [
  "className",
  "style",
] as const;

export function FormForgotPassword(props: FormForgotPasswordScaffoldProps) {
  const p = definedProps(props) as FormForgotPasswordScaffoldProps;
  const rest = restProps(props, FormForgotPasswordOwned);
  return (
    <div
      className={['form-forgot-password', p.className].filter(Boolean).join(' ')}
      data-element="root"
      {...rest}
      style={p.style}
    >
      <InputField className="form-forgot-password__input-field" data-element="inputField" {...{ value: "Value", label: "Email", state: "default", valueType: "placeholder" }} />
      <ButtonGroup className="form-forgot-password__button-group" data-element="buttonGroup" {...{ buttonEnd: true, buttonStart: true, align: "center" }} />
    </div>
  );
}
