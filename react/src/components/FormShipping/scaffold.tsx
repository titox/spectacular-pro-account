// Generated. Do not edit — regenerate with `specs react`.
import * as React from 'react';
import './styles.css';
import { type FormShippingProps } from './contract';
import { definedProps, restProps } from '../../_runtime';
import { Text } from '../Text/scaffold';
import { InputField } from '../InputField/component';
import { SelectField } from '../SelectField/scaffold';
import { TextareaField } from '../TextareaField/scaffold';
import { CheckboxField } from '../CheckboxField/scaffold';
import { ButtonGroup } from '../ButtonGroup/component';

export interface FormShippingScaffoldProps
  extends FormShippingProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof FormShippingProps | "className" | "style"> {
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const FormShippingOwned = [
  "className",
  "style",
] as const;

export function FormShipping(props: FormShippingScaffoldProps) {
  const p = definedProps(props) as FormShippingScaffoldProps;
  const rest = restProps(props, FormShippingOwned);
  return (
    <div
      className={['form-shipping', p.className].filter(Boolean).join(' ')}
      data-element="root"
      {...rest}
      style={p.style}
    >
      <div className="form-shipping__legend" data-element="legend">
        <span className="form-shipping__shipping-information" data-element="shippingInformation">
          Shipping information
        </span>
        <Text className="form-shipping__text" data-element="text" {...{ text: "We ship within 2 working days" }} />
      </div>
      <InputField className="form-shipping__input-field" data-element="inputField" {...{ value: "Value", label: "Full Name", state: "default", valueType: "placeholder" }} />
      <SelectField className="form-shipping__select-field" data-element="selectField" {...{ error: "Error", value: "Value", open: false, label: "Location", state: "default", valueType: "default" }} />
      <TextareaField className="form-shipping__textarea-field" data-element="textareaField" {...{ value: "Value", label: "Delivery note", state: "default", valueType: "placeholder" }} />
      <CheckboxField className="form-shipping__checkbox-field" data-element="checkboxField" {...{ required: true, error: "Error", hasError: false, label: "I accept the terms", description: "Read our T&Cs", hasDescription: true, state: "default", valueType: "checked" }} />
      <ButtonGroup className="form-shipping__button-group" data-element="buttonGroup" {...{ buttonEnd: true, buttonStart: false, align: "justify" }} />
    </div>
  );
}
