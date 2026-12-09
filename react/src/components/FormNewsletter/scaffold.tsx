// Generated. Do not edit — regenerate with `specs react`.
import * as React from 'react';
import './styles.css';
import { type FormNewsletterProps } from './contract';
import { definedProps, restProps } from '../../_runtime';
import { InputField } from '../InputField/component';
import { Button } from '../Button/component';

export interface FormNewsletterScaffoldProps
  extends FormNewsletterProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof FormNewsletterProps | "className" | "style"> {
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const FormNewsletterOwned = [
  "className",
  "style",
] as const;

export function FormNewsletter(props: FormNewsletterScaffoldProps) {
  const p = definedProps(props) as FormNewsletterScaffoldProps;
  const rest = restProps(props, FormNewsletterOwned);
  return (
    <div
      className={['form-newsletter', p.className].filter(Boolean).join(' ')}
      data-element="root"
      {...rest}
      style={p.style}
    >
      <InputField className="form-newsletter__input-field" data-element="inputField" {...{ value: "you@example.com", state: "default", valueType: "default" }} />
      <Button className="form-newsletter__button" data-element="button" {...{ label: "Submit", variant: "primary", state: "default", size: "medium" }} />
    </div>
  );
}
