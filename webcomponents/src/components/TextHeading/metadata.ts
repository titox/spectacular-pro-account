// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// Slot shapes and visibility rules, for tooling that reasons about this
// component. Not part of the props API — a consumer writes `TextHeadingProps`.

import type { TextHeadingProps } from './contract';

export interface TextHeadingSlots {
  root: string;
}

export type TextHeadingSlotRuleProp = keyof TextHeadingProps;

export type TextHeadingSlotVisibility =
  | { kind: 'always' }
  | { kind: 'whenTrue'; prop: TextHeadingSlotRuleProp }
  | { kind: 'whenNotNull'; prop: TextHeadingSlotRuleProp }
  | { kind: 'whenNull'; prop: TextHeadingSlotRuleProp }
  | { kind: 'whenValue'; prop: TextHeadingSlotRuleProp; value: string };

export const TextHeadingSlotRules = {
  root: { kind: 'always' },
} satisfies Record<keyof TextHeadingSlots, TextHeadingSlotVisibility>;
