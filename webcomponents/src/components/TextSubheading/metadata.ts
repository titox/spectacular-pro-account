// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// Slot shapes and visibility rules, for tooling that reasons about this
// component. Not part of the props API — a consumer writes `TextSubheadingProps`.

import type { TextSubheadingProps } from './contract';

export interface TextSubheadingSlots {
  root: string;
}

export type TextSubheadingSlotRuleProp = keyof TextSubheadingProps;

export type TextSubheadingSlotVisibility =
  | { kind: 'always' }
  | { kind: 'whenTrue'; prop: TextSubheadingSlotRuleProp }
  | { kind: 'whenNotNull'; prop: TextSubheadingSlotRuleProp }
  | { kind: 'whenNull'; prop: TextSubheadingSlotRuleProp }
  | { kind: 'whenValue'; prop: TextSubheadingSlotRuleProp; value: string };

export const TextSubheadingSlotRules = {
  root: { kind: 'always' },
} satisfies Record<keyof TextSubheadingSlots, TextSubheadingSlotVisibility>;
