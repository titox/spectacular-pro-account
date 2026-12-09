// Generated. Do not edit — regenerate with `specs react`.
import * as React from 'react';
import './styles.css';
import { type FormRegisterProps } from './contract';
import { definedProps, restProps } from '../../_runtime';
import { InputField } from '../InputField/component';
import { CheckboxField } from '../CheckboxField/scaffold';
import { ButtonGroup } from '../ButtonGroup/component';

export interface FormRegisterScaffoldProps
  extends FormRegisterProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof FormRegisterProps | "className" | "style"> {
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const FormRegisterOwned = [
  "className",
  "style",
] as const;

export function FormRegister(props: FormRegisterScaffoldProps) {
  const p = definedProps(props) as FormRegisterScaffoldProps;
  const rest = restProps(props, FormRegisterOwned);
  return (
    <div
      className={['form-register', p.className].filter(Boolean).join(' ')}
      data-element="root"
      {...rest}
      style={p.style}
    >
      <InputField className="form-register__input-field" data-element="inputField" {...{ value: "Value", label: "Password", state: "default", valueType: "placeholder" }} />
      <InputField className="form-register__input-field" data-element="inputField" {...{ value: "Value", label: "Password", state: "default", valueType: "placeholder" }} />
      <CheckboxField className="form-register__checkbox-field" data-element="checkboxField" {...{ required: true, error: "Error", hasError: false, label: "Label", description: "Description", hasDescription: true, state: "default", valueType: "checked" }} />
      <ButtonGroup className="form-register__button-group" data-element="buttonGroup" {...{ buttonEnd: true, buttonStart: false, align: "justify" }} />
    </div>
  );
}
