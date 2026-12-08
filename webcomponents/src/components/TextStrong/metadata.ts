// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// Slot shapes and visibility rules, for tooling that reasons about this
// component. Not part of the props API — a consumer writes `TextStrongProps`.

import type { TextStrongProps } from './contract';

export interface TextStrongSlots {
  root: string;
}

export type TextStrongSlotRuleProp = keyof TextStrongProps;

export type TextStrongSlotVisibility =
  | { kind: 'always' }
  | { kind: 'whenTrue'; prop: TextStrongSlotRuleProp }
  | { kind: 'whenNotNull'; prop: TextStrongSlotRuleProp }
  | { kind: 'whenNull'; prop: TextStrongSlotRuleProp }
  | { kind: 'whenValue'; prop: TextStrongSlotRuleProp; value: string };

export const TextStrongSlotRules = {
  root: { kind: 'always' },
} satisfies Record<keyof TextStrongSlots, TextStrongSlotVisibility>;
