// Generated. Do not edit — regenerate with `specs react`.

export type MenuItemState =
  | 'default'
  | 'hover'
  | 'disabled';

export interface MenuItemProps {
  state?: MenuItemState;
  icon?: string | null;
  hasShortcut?: boolean;
  label?: string | null;
  description?: string | null;
}

export const MenuItemDefaults = {
  state: "default",
  hasShortcut: true,
} satisfies MenuItemProps;
