// Generated. Do not edit — regenerate with `specs react`.
import * as React from 'react';
import './styles.css';
import { type FormContactProps } from './contract';
import { definedProps, restProps } from '../../_runtime';
import { InputField } from '../InputField/component';
import { TextareaField } from '../TextareaField/scaffold';
import { ButtonGroup } from '../ButtonGroup/component';

export interface FormContactScaffoldProps
  extends FormContactProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof FormContactProps | "className" | "style"> {
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const FormContactOwned = [
  "className",
  "style",
] as const;

export function FormContact(props: FormContactScaffoldProps) {
  const p = definedProps(props) as FormContactScaffoldProps;
  const rest = restProps(props, FormContactOwned);
  return (
    <div
      className={['form-contact', p.className].filter(Boolean).join(' ')}
      data-element="root"
      {...rest}
      style={p.style}
    >
      <InputField className="form-contact__input-field" data-element="inputField" {...{ value: "Value", label: "Email", state: "default", valueType: "placeholder" }} />
      <InputField className="form-contact__input-field" data-element="inputField" {...{ value: "Value", label: "Email", state: "default", valueType: "placeholder" }} />
      <InputField className="form-contact__input-field" data-element="inputField" {...{ value: "Value", label: "Email", state: "default", valueType: "placeholder" }} />
      <TextareaField className="form-contact__textarea-field" data-element="textareaField" {...{ value: "Value", label: "Message", state: "default", valueType: "placeholder" }} />
      <ButtonGroup className="form-contact__button-group" data-element="buttonGroup" {...{ buttonEnd: true, buttonStart: false, align: "justify" }} />
    </div>
  );
}
