// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// Slot shapes and visibility rules, for tooling that reasons about this
// component. Not part of the props API — a consumer writes `TextCodeProps`.

import type { TextCodeProps } from './contract';

export interface TextCodeSlots {
  root: string;
}

export type TextCodeSlotRuleProp = keyof TextCodeProps;

export type TextCodeSlotVisibility =
  | { kind: 'always' }
  | { kind: 'whenTrue'; prop: TextCodeSlotRuleProp }
  | { kind: 'whenNotNull'; prop: TextCodeSlotRuleProp }
  | { kind: 'whenNull'; prop: TextCodeSlotRuleProp }
  | { kind: 'whenValue'; prop: TextCodeSlotRuleProp; value: string };

export const TextCodeSlotRules = {
  root: { kind: 'always' },
} satisfies Record<keyof TextCodeSlots, TextCodeSlotVisibility>;
