// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// Slot shapes and visibility rules, for tooling that reasons about this
// component. Not part of the props API — a consumer writes `TabsProps`.

import type { TabsProps } from './contract';

export interface TabsSlots {
  root: unknown;
}

export type TabsSlotRuleProp = keyof TabsProps | 'slot';

export type TabsSlotVisibility =
  | { kind: 'always' }
  | { kind: 'whenTrue'; prop: TabsSlotRuleProp }
  | { kind: 'whenNotNull'; prop: TabsSlotRuleProp }
  | { kind: 'whenNull'; prop: TabsSlotRuleProp }
  | { kind: 'whenValue'; prop: TabsSlotRuleProp; value: string };

export const TabsSlotRules = {
  root: { kind: 'always' },
} satisfies Record<keyof TabsSlots, TabsSlotVisibility>;
