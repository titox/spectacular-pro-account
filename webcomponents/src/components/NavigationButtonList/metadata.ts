// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// Slot shapes and visibility rules, for tooling that reasons about this
// component. Not part of the props API — a consumer writes `NavigationButtonListProps`.

import type { NavigationButtonListProps } from './contract';

export interface NavigationButtonListSlots {
  root: unknown;
}

export type NavigationButtonListSlotRuleProp = keyof NavigationButtonListProps | 'slot';

export type NavigationButtonListSlotVisibility =
  | { kind: 'always' }
  | { kind: 'whenTrue'; prop: NavigationButtonListSlotRuleProp }
  | { kind: 'whenNotNull'; prop: NavigationButtonListSlotRuleProp }
  | { kind: 'whenNull'; prop: NavigationButtonListSlotRuleProp }
  | { kind: 'whenValue'; prop: NavigationButtonListSlotRuleProp; value: string };

export const NavigationButtonListSlotRules = {
  root: { kind: 'always' },
} satisfies Record<keyof NavigationButtonListSlots, NavigationButtonListSlotVisibility>;
