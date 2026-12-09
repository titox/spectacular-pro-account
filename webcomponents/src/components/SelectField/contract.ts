// Generated. Do not edit — regenerate with `specs webcomponents`.

export type SelectFieldState =
  | 'default'
  | 'error'
  | 'disabled'
  | 'hover'
  | 'focus';
export type SelectFieldValueType =
  | 'default'
  | 'placeholder';

export interface SelectFieldProps {
  state?: SelectFieldState;
  valueType?: SelectFieldValueType;
  label?: string | null;
  error?: string | null;
  open?: boolean;
  description?: string | null;
  value?: string | null;
}

export const SelectFieldDefaults = {
  state: "default",
  valueType: "default",
  open: false,
  description: null,
} satisfies SelectFieldProps;
