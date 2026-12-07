// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// Slot shapes and visibility rules, for tooling that reasons about this
// component. Not part of the props API — a consumer writes `CheckboxFieldProps`.

import type { CheckboxFieldProps } from './contract';

export interface CheckboxFieldSlots {
  label: string;
  description: string;
  error: string;
}

export type CheckboxFieldSlotRuleProp = keyof CheckboxFieldProps;

export type CheckboxFieldSlotVisibility =
  | { kind: 'always' }
  | { kind: 'whenTrue'; prop: CheckboxFieldSlotRuleProp }
  | { kind: 'whenNotNull'; prop: CheckboxFieldSlotRuleProp }
  | { kind: 'whenNull'; prop: CheckboxFieldSlotRuleProp }
  | { kind: 'whenValue'; prop: CheckboxFieldSlotRuleProp; value: string };

export const CheckboxFieldSlotRules = {
  label: { kind: 'always' },
  description: { kind: 'always' },
  error: { kind: 'always' },
} satisfies Record<keyof CheckboxFieldSlots, CheckboxFieldSlotVisibility>;
