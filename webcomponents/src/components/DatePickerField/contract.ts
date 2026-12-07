// Generated. Do not edit — regenerate with `specs webcomponents`.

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
  onChange?: (e: Event) => void;
  /** What happens on blur — typically validation — is the consumer's. */
  onBlur?: (e: FocusEvent) => void;
  /** Form submission identity. */
  name?: string;
  /** Fires on click, Enter and Space. */
  onClick?: (e: MouseEvent) => void;
  type?: 'button' | 'submit' | 'reset';
}

export const DatePickerFieldDefaults = {
  state: "default",
  valueType: "default",
  description: null,
} satisfies DatePickerFieldProps;
