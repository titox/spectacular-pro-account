// Generated. Do not edit — regenerate with `specs webcomponents`.

export type DateInputFieldState =
  | 'default'
  | 'error'
  | 'disabled'
  | 'hover'
  | 'focus';
export type DateInputFieldValueType =
  | 'default'
  | 'placeholder';

export interface DateInputFieldProps {
  state?: DateInputFieldState;
  valueType?: DateInputFieldValueType;
  label?: string | null;
  error?: string | null;
  description?: string | null;
  day?: string | null;
  month?: string | null;
  year?: string | null;
}

export const DateInputFieldDefaults = {
  state: "default",
  valueType: "default",
  description: null,
} satisfies DateInputFieldProps;
