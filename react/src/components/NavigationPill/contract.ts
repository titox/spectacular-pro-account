// Generated. Do not edit — regenerate with `specs react`.

export type NavigationPillState =
  | 'default'
  | 'active'
  | 'hover'
  | 'focus'
  | 'disabled';

export interface NavigationPillProps {
  state?: NavigationPillState;
  label?: string | null;
}

export const NavigationPillDefaults = {
  state: "default",
} satisfies NavigationPillProps;
