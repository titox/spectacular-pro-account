// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// Slot shapes and visibility rules, for tooling that reasons about this
// component. Not part of the props API — a consumer writes `TextareaFieldProps`.

import type { TextareaFieldProps } from './contract';

export interface TextareaFieldSlots {
  label?: string;
  description?: string;
  value: string;
  hint?: string;
}

export type TextareaFieldSlotRuleProp = keyof TextareaFieldProps;

export type TextareaFieldSlotVisibility =
  | { kind: 'always' }
  | { kind: 'whenTrue'; prop: TextareaFieldSlotRuleProp }
  | { kind: 'whenNotNull'; prop: TextareaFieldSlotRuleProp }
  | { kind: 'whenNull'; prop: TextareaFieldSlotRuleProp }
  | { kind: 'whenValue'; prop: TextareaFieldSlotRuleProp; value: string };

export const TextareaFieldSlotRules = {
  label: { kind: 'whenNotNull', prop: 'label' },
  description: { kind: 'whenNotNull', prop: 'description' },
  value: { kind: 'always' },
  hint: { kind: 'whenNotNull', prop: 'error' },
} satisfies Record<keyof TextareaFieldSlots, TextareaFieldSlotVisibility>;
