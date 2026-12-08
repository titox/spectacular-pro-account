// Hand-written entry point: emit uses this file in place of scaffold.tsx.
// The emitted form repeats the Email label three times, drops the Submit label and does not
// pass the placeholder look to the textarea. Fields and labels follow Figma.
import * as React from 'react';
import './overrides.css';
import './styles.css';
import { type FormContactProps } from './contract';
import { definedProps, restProps } from '../../_runtime';
import { InputField } from '../InputField/component';
import { TextareaField } from '../TextareaField/scaffold';
import { ButtonGroup } from '../ButtonGroup/component';

export interface FormContactOverrideProps
  extends FormContactProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof FormContactProps | 'className' | 'style'> {
  className?: string;
  style?: React.CSSProperties;
}

const FormContactOwned = ['className', 'style'] as const;

export function FormContact(props: FormContactOverrideProps) {
  const p = definedProps(props) as FormContactOverrideProps;
  const rest = restProps(props, FormContactOwned);
  return (
    <div
      className={['form-contact', p.className].filter(Boolean).join(' ')}
      data-element="root"
      {...rest}
      style={p.style}
    >
      <InputField className="form-contact__input-field" data-element="inputField" {...{ value: 'Value', label: 'Name', state: 'default', valueType: 'placeholder' }} />
      <InputField className="form-contact__input-field" data-element="inputField" {...{ value: 'Value', label: 'Surname', state: 'default', valueType: 'placeholder' }} />
      <InputField className="form-contact__input-field" data-element="inputField" {...{ value: 'Value', label: 'Email', state: 'default', valueType: 'placeholder' }} />
      <TextareaField className="form-contact__textarea-field" data-element="textareaField" {...{ value: 'Value', label: 'Message', state: 'default', valueType: 'placeholder' }} />
      <ButtonGroup className="form-contact__button-group" data-element="buttonGroup" buttonEnd buttonStart={false} align="justify" endLabel="Submit" />
    </div>
  );
}
