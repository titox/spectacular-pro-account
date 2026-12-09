// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// Slot shapes and visibility rules, for tooling that reasons about this
// component. Not part of the props API — a consumer writes `TextContentHeadingProps`.

import type { TextContentHeadingProps } from './contract';

export interface TextContentHeadingSlots {
  heading: string;
  subheading?: string;
}

export type TextContentHeadingSlotRuleProp = keyof TextContentHeadingProps;

export type TextContentHeadingSlotVisibility =
  | { kind: 'always' }
  | { kind: 'whenTrue'; prop: TextContentHeadingSlotRuleProp }
  | { kind: 'whenNotNull'; prop: TextContentHeadingSlotRuleProp }
  | { kind: 'whenNull'; prop: TextContentHeadingSlotRuleProp }
  | { kind: 'whenValue'; prop: TextContentHeadingSlotRuleProp; value: string };

export const TextContentHeadingSlotRules = {
  heading: { kind: 'always' },
  subheading: { kind: 'whenNotNull', prop: 'subheading' },
} satisfies Record<keyof TextContentHeadingSlots, TextContentHeadingSlotVisibility>;
