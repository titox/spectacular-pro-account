// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// Slot shapes and visibility rules, for tooling that reasons about this
// component. Not part of the props API — a consumer writes `SwitchFieldProps`.

import type { SwitchFieldProps } from './contract';

export interface SwitchFieldSlots {
  label?: string;
  description?: string;
}

export type SwitchFieldSlotRuleProp = keyof SwitchFieldProps;

export type SwitchFieldSlotVisibility =
  | { kind: 'always' }
  | { kind: 'whenTrue'; prop: SwitchFieldSlotRuleProp }
  | { kind: 'whenNotNull'; prop: SwitchFieldSlotRuleProp }
  | { kind: 'whenNull'; prop: SwitchFieldSlotRuleProp }
  | { kind: 'whenValue'; prop: SwitchFieldSlotRuleProp; value: string };

export const SwitchFieldSlotRules = {
  label: { kind: 'whenNotNull', prop: 'label' },
  description: { kind: 'whenNotNull', prop: 'description' },
} satisfies Record<keyof SwitchFieldSlots, SwitchFieldSlotVisibility>;
