// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// Slot shapes and visibility rules, for tooling that reasons about this
// component. Not part of the props API — a consumer writes `DateInputFieldProps`.

import type { DateInputFieldProps } from './contract';

export interface DateInputFieldSlots {
  label?: string;
  description?: string;
  dD: string;
  mM: string;
  yYYY: string;
  error?: string;
}

export type DateInputFieldSlotRuleProp = keyof DateInputFieldProps;

export type DateInputFieldSlotVisibility =
  | { kind: 'always' }
  | { kind: 'whenTrue'; prop: DateInputFieldSlotRuleProp }
  | { kind: 'whenNotNull'; prop: DateInputFieldSlotRuleProp }
  | { kind: 'whenNull'; prop: DateInputFieldSlotRuleProp }
  | { kind: 'whenValue'; prop: DateInputFieldSlotRuleProp; value: string };

export const DateInputFieldSlotRules = {
  label: { kind: 'whenNotNull', prop: 'label' },
  description: { kind: 'whenNotNull', prop: 'description' },
  dD: { kind: 'always' },
  mM: { kind: 'always' },
  yYYY: { kind: 'always' },
  error: { kind: 'whenNotNull', prop: 'error' },
} satisfies Record<keyof DateInputFieldSlots, DateInputFieldSlotVisibility>;
