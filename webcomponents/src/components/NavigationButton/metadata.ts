// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// Slot shapes and visibility rules, for tooling that reasons about this
// component. Not part of the props API — a consumer writes `NavigationButtonProps`.

import type { NavigationButtonProps } from './contract';

export interface NavigationButtonSlots {
  label?: string;
}

export type NavigationButtonSlotRuleProp = keyof NavigationButtonProps;

export type NavigationButtonSlotVisibility =
  | { kind: 'always' }
  | { kind: 'whenTrue'; prop: NavigationButtonSlotRuleProp }
  | { kind: 'whenNotNull'; prop: NavigationButtonSlotRuleProp }
  | { kind: 'whenNull'; prop: NavigationButtonSlotRuleProp }
  | { kind: 'whenValue'; prop: NavigationButtonSlotRuleProp; value: string };

export const NavigationButtonSlotRules = {
  label: { kind: 'whenNotNull', prop: 'label' },
} satisfies Record<keyof NavigationButtonSlots, NavigationButtonSlotVisibility>;
