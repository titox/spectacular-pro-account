// Generated. Do not edit — regenerate with `specs webcomponents`.

export type RadioFieldState =
  | 'default'
  | 'disabled'
  | 'hover'
  | 'focus'
  | 'error';
export type RadioFieldValueType =
  | 'unchecked'
  | 'checked';

export interface RadioFieldProps {
  state?: RadioFieldState;
  valueType?: RadioFieldValueType;
  hasDescription?: boolean;
  description?: string | null;
  label?: string | null;
  hasError?: boolean;
  error?: string | null;
}

export const RadioFieldDefaults = {
  state: "default",
  valueType: "checked",
  hasDescription: true,
  hasError: false,
} satisfies RadioFieldProps;
