// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// Slot shapes and visibility rules, for tooling that reasons about this
// component. Not part of the props API — a consumer writes `InputFieldProps`.

import type { InputFieldProps } from './contract';

export interface InputFieldSlots {
  label?: string;
  value: string;
  description?: string;
  error?: string;
}

export type InputFieldSlotRuleProp = keyof InputFieldProps;

export type InputFieldSlotVisibility =
  | { kind: 'always' }
  | { kind: 'whenTrue'; prop: InputFieldSlotRuleProp }
  | { kind: 'whenNotNull'; prop: InputFieldSlotRuleProp }
  | { kind: 'whenNull'; prop: InputFieldSlotRuleProp }
  | { kind: 'whenValue'; prop: InputFieldSlotRuleProp; value: string };

export const InputFieldSlotRules = {
  label: { kind: 'whenNotNull', prop: 'label' },
  value: { kind: 'always' },
  description: { kind: 'whenNotNull', prop: 'description' },
  error: { kind: 'whenNotNull', prop: 'error' },
} satisfies Record<keyof InputFieldSlots, InputFieldSlotVisibility>;
