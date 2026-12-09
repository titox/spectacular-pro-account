// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// Slot shapes and visibility rules, for tooling that reasons about this
// component. Not part of the props API — a consumer writes `SelectFieldProps`.

import type { SelectFieldProps } from './contract';

export interface SelectFieldSlots {
  label?: string;
  description?: string;
  value: string;
  error?: string;
}

export type SelectFieldSlotRuleProp = keyof SelectFieldProps;

export type SelectFieldSlotVisibility =
  | { kind: 'always' }
  | { kind: 'whenTrue'; prop: SelectFieldSlotRuleProp }
  | { kind: 'whenNotNull'; prop: SelectFieldSlotRuleProp }
  | { kind: 'whenNull'; prop: SelectFieldSlotRuleProp }
  | { kind: 'whenValue'; prop: SelectFieldSlotRuleProp; value: string };

export const SelectFieldSlotRules = {
  label: { kind: 'whenNotNull', prop: 'label' },
  description: { kind: 'whenNotNull', prop: 'description' },
  value: { kind: 'always' },
  error: { kind: 'whenNotNull', prop: 'error' },
} satisfies Record<keyof SelectFieldSlots, SelectFieldSlotVisibility>;
