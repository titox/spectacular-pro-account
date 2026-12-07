// Generated. Do not edit — regenerate with `specs webcomponents`.

export type IconButtonVariant =
  | 'primary'
  | 'neutral'
  | 'subtle';
export type IconButtonState =
  | 'default'
  | 'hover'
  | 'disabled'
  | 'focus';
export type IconButtonSize =
  | 'medium'
  | 'small';

export interface IconButtonProps {
  variant?: IconButtonVariant;
  state?: IconButtonState;
  size?: IconButtonSize;
  icon?: string | null;
}

export const IconButtonDefaults = {
  variant: "primary",
  state: "default",
  size: "medium",
} satisfies IconButtonProps;
