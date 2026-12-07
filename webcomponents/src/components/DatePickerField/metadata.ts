// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// Slot shapes and visibility rules, for tooling that reasons about this
// component. Not part of the props API — a consumer writes `DatePickerFieldProps`.

import type { DatePickerFieldProps } from './contract';

export interface DatePickerFieldSlots {
  label?: string;
  description?: string;
  value: string;
  error?: string;
}

export type DatePickerFieldSlotRuleProp = keyof DatePickerFieldProps;

export type DatePickerFieldSlotVisibility =
  | { kind: 'always' }
  | { kind: 'whenTrue'; prop: DatePickerFieldSlotRuleProp }
  | { kind: 'whenNotNull'; prop: DatePickerFieldSlotRuleProp }
  | { kind: 'whenNull'; prop: DatePickerFieldSlotRuleProp }
  | { kind: 'whenValue'; prop: DatePickerFieldSlotRuleProp; value: string };

export const DatePickerFieldSlotRules = {
  label: { kind: 'whenNotNull', prop: 'label' },
  description: { kind: 'whenNotNull', prop: 'description' },
  value: { kind: 'always' },
  error: { kind: 'whenNotNull', prop: 'error' },
} satisfies Record<keyof DatePickerFieldSlots, DatePickerFieldSlotVisibility>;
