// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// Slot shapes and visibility rules, for tooling that reasons about this
// component. Not part of the props API — a consumer writes `MenuShortcutProps`.

import type { MenuShortcutProps } from './contract';

export interface MenuShortcutSlots {
  a: string;
}

export type MenuShortcutSlotRuleProp = keyof MenuShortcutProps;

export type MenuShortcutSlotVisibility =
  | { kind: 'always' }
  | { kind: 'whenTrue'; prop: MenuShortcutSlotRuleProp }
  | { kind: 'whenNotNull'; prop: MenuShortcutSlotRuleProp }
  | { kind: 'whenNull'; prop: MenuShortcutSlotRuleProp }
  | { kind: 'whenValue'; prop: MenuShortcutSlotRuleProp; value: string };

export const MenuShortcutSlotRules = {
  a: { kind: 'always' },
} satisfies Record<keyof MenuShortcutSlots, MenuShortcutSlotVisibility>;
