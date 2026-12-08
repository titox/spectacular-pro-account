// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// Slot shapes and visibility rules, for tooling that reasons about this
// component. Not part of the props API — a consumer writes `TextProps`.

import type { TextProps } from './contract';

export interface TextSlots {
  root: string;
}

export type TextSlotRuleProp = keyof TextProps;

export type TextSlotVisibility =
  | { kind: 'always' }
  | { kind: 'whenTrue'; prop: TextSlotRuleProp }
  | { kind: 'whenNotNull'; prop: TextSlotRuleProp }
  | { kind: 'whenNull'; prop: TextSlotRuleProp }
  | { kind: 'whenValue'; prop: TextSlotRuleProp; value: string };

export const TextSlotRules = {
  root: { kind: 'always' },
} satisfies Record<keyof TextSlots, TextSlotVisibility>;
