// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// Slot shapes and visibility rules, for tooling that reasons about this
// component. Not part of the props API — a consumer writes `NavigationPillListProps`.

import type { NavigationPillListProps } from './contract';

export interface NavigationPillListSlots {
  slot: unknown;
  slot2?: unknown;
}

export type NavigationPillListSlotRuleProp = keyof NavigationPillListProps | 'slot' | 'slot2';

export type NavigationPillListSlotVisibility =
  | { kind: 'always' }
  | { kind: 'whenTrue'; prop: NavigationPillListSlotRuleProp }
  | { kind: 'whenNotNull'; prop: NavigationPillListSlotRuleProp }
  | { kind: 'whenNull'; prop: NavigationPillListSlotRuleProp }
  | { kind: 'whenValue'; prop: NavigationPillListSlotRuleProp; value: string };

export const NavigationPillListSlotRules = {
  slot: { kind: 'always' },
  slot2: { kind: 'whenValue', prop: 'direction', value: "Column" },
} satisfies Record<keyof NavigationPillListSlots, NavigationPillListSlotVisibility>;
