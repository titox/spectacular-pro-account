// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// Slot shapes and visibility rules, for tooling that reasons about this
// component. Not part of the props API — a consumer writes `TextSmallProps`.

import type { TextSmallProps } from './contract';

export interface TextSmallSlots {
  root: string;
}

export type TextSmallSlotRuleProp = keyof TextSmallProps;

export type TextSmallSlotVisibility =
  | { kind: 'always' }
  | { kind: 'whenTrue'; prop: TextSmallSlotRuleProp }
  | { kind: 'whenNotNull'; prop: TextSmallSlotRuleProp }
  | { kind: 'whenNull'; prop: TextSmallSlotRuleProp }
  | { kind: 'whenValue'; prop: TextSmallSlotRuleProp; value: string };

export const TextSmallSlotRules = {
  root: { kind: 'always' },
} satisfies Record<keyof TextSmallSlots, TextSmallSlotVisibility>;
