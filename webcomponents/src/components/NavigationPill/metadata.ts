// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// Slot shapes and visibility rules, for tooling that reasons about this
// component. Not part of the props API — a consumer writes `NavigationPillProps`.

import type { NavigationPillProps } from './contract';

export interface NavigationPillSlots {
  title: string;
}

export type NavigationPillSlotRuleProp = keyof NavigationPillProps;

export type NavigationPillSlotVisibility =
  | { kind: 'always' }
  | { kind: 'whenTrue'; prop: NavigationPillSlotRuleProp }
  | { kind: 'whenNotNull'; prop: NavigationPillSlotRuleProp }
  | { kind: 'whenNull'; prop: NavigationPillSlotRuleProp }
  | { kind: 'whenValue'; prop: NavigationPillSlotRuleProp; value: string };

export const NavigationPillSlotRules = {
  title: { kind: 'always' },
} satisfies Record<keyof NavigationPillSlots, NavigationPillSlotVisibility>;
