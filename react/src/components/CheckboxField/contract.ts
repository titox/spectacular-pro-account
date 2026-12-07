// Generated. Do not edit — regenerate with `specs react`.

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
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  /** What happens on blur — typically validation — is the consumer's. */
  onBlur?: (e: React.FocusEvent) => void;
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
