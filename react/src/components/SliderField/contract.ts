// Generated. Do not edit — regenerate with `specs react`.

export type SliderFieldState =
  | 'default'
  | 'disabled'
  | 'hover'
  | 'focus';

export interface SliderFieldProps {
  state?: SliderFieldState;
  label?: string | null;
  description?: string | null;
  hasLabel?: boolean;
}

export const SliderFieldDefaults = {
  state: "default",
  hasLabel: true,
} satisfies SliderFieldProps;
