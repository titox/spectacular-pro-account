// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// Slot shapes and visibility rules, for tooling that reasons about this
// component. Not part of the props API — a consumer writes `RadioFieldProps`.

import type { RadioFieldProps } from './contract';

export interface RadioFieldSlots {
  label: string;
  description: string;
  error: string;
}

export type RadioFieldSlotRuleProp = keyof RadioFieldProps;

export type RadioFieldSlotVisibility =
  | { kind: 'always' }
  | { kind: 'whenTrue'; prop: RadioFieldSlotRuleProp }
  | { kind: 'whenNotNull'; prop: RadioFieldSlotRuleProp }
  | { kind: 'whenNull'; prop: RadioFieldSlotRuleProp }
  | { kind: 'whenValue'; prop: RadioFieldSlotRuleProp; value: string };

export const RadioFieldSlotRules = {
  label: { kind: 'always' },
  description: { kind: 'always' },
  error: { kind: 'always' },
} satisfies Record<keyof RadioFieldSlots, RadioFieldSlotVisibility>;
