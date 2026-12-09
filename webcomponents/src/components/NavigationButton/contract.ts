// Generated. Do not edit — regenerate with `specs webcomponents`.

export type NavigationButtonState =
  | 'default'
  | 'hover'
  | 'active';
export type NavigationButtonDirection =
  | 'column'
  | 'row';
export type NavigationButtonType =
  | 'small'
  | 'medium';

export interface NavigationButtonProps {
  state?: NavigationButtonState;
  direction?: NavigationButtonDirection;
  type?: NavigationButtonType;
  label?: string | null;
  icon?: string | null;
}

export const NavigationButtonDefaults = {
  state: "default",
  direction: "column",
  type: "small",
} satisfies NavigationButtonProps;
