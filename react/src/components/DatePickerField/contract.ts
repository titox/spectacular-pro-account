// Generated. Do not edit — regenerate with `specs react`.

export type DatePickerFieldState =
  | 'default'
  | 'error'
  | 'disabled'
  | 'hover'
  | 'focus';
export type DatePickerFieldValueType =
  | 'default'
  | 'placeholder';

export interface DatePickerFieldProps {
  state?: DatePickerFieldState;
  valueType?: DatePickerFieldValueType;
  label?: string | null;
  error?: string | null;
  description?: string | null;
  value?: string | null;
  /** Fires on every keystroke, after the value updates. */
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  /** What happens on blur — typically validation — is the consumer's. */
  onBlur?: (e: React.FocusEvent) => void;
  /** Form submission identity. */
  name?: string;
  /** Fires on click, Enter and Space. */
  onClick?: (e: React.MouseEvent) => void;
  type?: 'button' | 'submit' | 'reset';
}

export const DatePickerFieldDefaults = {
  state: "default",
  valueType: "default",
  description: null,
} satisfies DatePickerFieldProps;
