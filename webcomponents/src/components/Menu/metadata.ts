// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// Slot shapes and visibility rules, for tooling that reasons about this
// component. Not part of the props API — a consumer writes `MenuProps`.

import type { MenuProps } from './contract';

export interface MenuSlots {
  slot: unknown;
}

export type MenuSlotRuleProp = keyof MenuProps | 'slot';

export type MenuSlotVisibility =
  | { kind: 'always' }
  | { kind: 'whenTrue'; prop: MenuSlotRuleProp }
  | { kind: 'whenNotNull'; prop: MenuSlotRuleProp }
  | { kind: 'whenNull'; prop: MenuSlotRuleProp }
  | { kind: 'whenValue'; prop: MenuSlotRuleProp; value: string };

export const MenuSlotRules = {
  slot: { kind: 'always' },
} satisfies Record<keyof MenuSlots, MenuSlotVisibility>;
