// Generated. Do not edit — regenerate with `specs webcomponents`.

export type ButtonDangerVariant =
  | 'primary'
  | 'subtle';
export type ButtonDangerState =
  | 'default'
  | 'hover'
  | 'disabled'
  | 'focus';
export type ButtonDangerSize =
  | 'medium'
  | 'small';

export interface ButtonDangerProps {
  variant?: ButtonDangerVariant;
  state?: ButtonDangerState;
  size?: ButtonDangerSize;
  label?: string | null;
  iconEnd?: string | null;
  iconStart?: string | null;
}

export const ButtonDangerDefaults = {
  variant: "primary",
  state: "default",
  size: "medium",
  iconEnd: null,
  iconStart: null,
} satisfies ButtonDangerProps;
