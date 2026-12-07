// Generated. Do not edit — regenerate with `specs react`.

export type InputFieldState =
  | 'disabled'
  | 'default'
  | 'error'
  | 'hover'
  | 'focus';
export type InputFieldValueType =
  | 'default'
  | 'placeholder';

export interface InputFieldProps {
  state?: InputFieldState;
  valueType?: InputFieldValueType;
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
}

export const InputFieldDefaults = {
  state: "default",
  valueType: "default",
  error: null,
  description: null,
} satisfies InputFieldProps;
