// Generated. Do not edit — regenerate with `specs webcomponents`.

export type CheckboxFieldState =
  | 'default'
  | 'disabled'
  | 'hover'
  | 'focus'
  | 'error'
  | 'pressed';
export type CheckboxFieldValueType =
  | 'unchecked'
  | 'checked'
  | 'indeterminate';

export interface CheckboxFieldProps {
  state?: CheckboxFieldState;
  valueType?: CheckboxFieldValueType;
  hasDescription?: boolean;
  description?: string | null;
  label?: string | null;
  hasError?: boolean;
  error?: string | null;
  required?: boolean;
  /** Fires after the checked state flips. */
  onChange?: (e: Event) => void;
  /** What happens on blur — typically validation — is the consumer's. */
  onBlur?: (e: FocusEvent) => void;
  /** Form submission identity. */
  name?: string;
  /** Submitted value. */
  value?: string;
}

export const CheckboxFieldDefaults = {
  state: "default",
  valueType: "checked",
  hasDescription: true,
  hasError: false,
  required: true,
} satisfies CheckboxFieldProps;
