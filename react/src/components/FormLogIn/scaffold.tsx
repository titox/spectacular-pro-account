// Generated. Do not edit — regenerate with `specs react`.
import * as React from 'react';
import './styles.css';
import { type FormLogInProps } from './contract';
import { definedProps, restProps } from '../../_runtime';
import { InputField } from '../InputField/component';
import { ButtonGroup } from '../ButtonGroup/component';
import { TextLink } from '../TextLink/scaffold';

export interface FormLogInScaffoldProps
  extends FormLogInProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof FormLogInProps | "className" | "style"> {
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const FormLogInOwned = [
  "className",
  "style",
] as const;

export function FormLogIn(props: FormLogInScaffoldProps) {
  const p = definedProps(props) as FormLogInScaffoldProps;
  const rest = restProps(props, FormLogInOwned);
  return (
    <div
      className={['form-log-in', p.className].filter(Boolean).join(' ')}
      data-element="root"
      {...rest}
      style={p.style}
    >
      <InputField className="form-log-in__input-field" data-element="inputField" {...{ value: "Value", label: "Password", state: "default", valueType: "placeholder" }} />
      <InputField className="form-log-in__input-field" data-element="inputField" {...{ value: "Value", label: "Password", state: "default", valueType: "placeholder" }} />
      <ButtonGroup className="form-log-in__button-group" data-element="buttonGroup" {...{ buttonEnd: true, buttonStart: false, align: "justify" }} />
      <TextLink className="form-log-in__text-link" data-element="textLink" {...{ text: "Forgot password?" }} />
    </div>
  );
}
