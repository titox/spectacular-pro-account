// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// Slot shapes and visibility rules, for tooling that reasons about this
// component. Not part of the props API — a consumer writes `MenuItemProps`.

import type { MenuItemProps } from './contract';

export interface MenuItemSlots {
  label: string;
  description?: string;
}

export type MenuItemSlotRuleProp = keyof MenuItemProps;

export type MenuItemSlotVisibility =
  | { kind: 'always' }
  | { kind: 'whenTrue'; prop: MenuItemSlotRuleProp }
  | { kind: 'whenNotNull'; prop: MenuItemSlotRuleProp }
  | { kind: 'whenNull'; prop: MenuItemSlotRuleProp }
  | { kind: 'whenValue'; prop: MenuItemSlotRuleProp; value: string };

export const MenuItemSlotRules = {
  label: { kind: 'always' },
  description: { kind: 'whenNotNull', prop: 'description' },
} satisfies Record<keyof MenuItemSlots, MenuItemSlotVisibility>;
