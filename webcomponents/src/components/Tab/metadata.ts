// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// Slot shapes and visibility rules, for tooling that reasons about this
// component. Not part of the props API — a consumer writes `TabProps`.

import type { TabProps } from './contract';

export interface TabSlots {
  label: string;
}

export type TabSlotRuleProp = keyof TabProps;

export type TabSlotVisibility =
  | { kind: 'always' }
  | { kind: 'whenTrue'; prop: TabSlotRuleProp }
  | { kind: 'whenNotNull'; prop: TabSlotRuleProp }
  | { kind: 'whenNull'; prop: TabSlotRuleProp }
  | { kind: 'whenValue'; prop: TabSlotRuleProp; value: string };

export const TabSlotRules = {
  label: { kind: 'always' },
} satisfies Record<keyof TabSlots, TabSlotVisibility>;
