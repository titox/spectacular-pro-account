// Generated. Do not edit — regenerate with `specs webcomponents`.

export type TextareaFieldState =
  | 'default'
  | 'error'
  | 'disabled'
  | 'hover'
  | 'focus';
export type TextareaFieldValueType =
  | 'default'
  | 'placeholder';

export interface TextareaFieldProps {
  state?: TextareaFieldState;
  valueType?: TextareaFieldValueType;
  label?: string | null;
  error?: string | null;
  description?: string | null;
  value?: string | null;
}

export const TextareaFieldDefaults = {
  state: "default",
  valueType: "default",
  error: null,
  description: null,
} satisfies TextareaFieldProps;
