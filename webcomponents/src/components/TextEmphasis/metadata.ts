// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// Slot shapes and visibility rules, for tooling that reasons about this
// component. Not part of the props API — a consumer writes `TextEmphasisProps`.

import type { TextEmphasisProps } from './contract';

export interface TextEmphasisSlots {
  root: string;
}

export type TextEmphasisSlotRuleProp = keyof TextEmphasisProps;

export type TextEmphasisSlotVisibility =
  | { kind: 'always' }
  | { kind: 'whenTrue'; prop: TextEmphasisSlotRuleProp }
  | { kind: 'whenNotNull'; prop: TextEmphasisSlotRuleProp }
  | { kind: 'whenNull'; prop: TextEmphasisSlotRuleProp }
  | { kind: 'whenValue'; prop: TextEmphasisSlotRuleProp; value: string };

export const TextEmphasisSlotRules = {
  root: { kind: 'always' },
} satisfies Record<keyof TextEmphasisSlots, TextEmphasisSlotVisibility>;
