// Generated. Do not edit — regenerate with `specs webcomponents`.

export type ButtonVariant =
  | 'primary'
  | 'neutral'
  | 'subtle';
export type ButtonState =
  | 'default'
  | 'hover'
  | 'disabled'
  | 'focus'
  | 'loading';
export type ButtonSize =
  | 'medium'
  | 'small';

export interface ButtonProps {
  variant?: ButtonVariant;
  state?: ButtonState;
  size?: ButtonSize;
  label?: string | null;
  iconEnd?: string | null;
  iconStart?: string | null;
}

export const ButtonDefaults = {
  variant: "primary",
  state: "default",
  size: "medium",
  iconEnd: null,
  iconStart: null,
} satisfies ButtonProps;
