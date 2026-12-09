// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// Slot shapes and visibility rules, for tooling that reasons about this
// component. Not part of the props API — a consumer writes `TextSubtitleProps`.

import type { TextSubtitleProps } from './contract';

export interface TextSubtitleSlots {
  root: string;
}

export type TextSubtitleSlotRuleProp = keyof TextSubtitleProps;

export type TextSubtitleSlotVisibility =
  | { kind: 'always' }
  | { kind: 'whenTrue'; prop: TextSubtitleSlotRuleProp }
  | { kind: 'whenNotNull'; prop: TextSubtitleSlotRuleProp }
  | { kind: 'whenNull'; prop: TextSubtitleSlotRuleProp }
  | { kind: 'whenValue'; prop: TextSubtitleSlotRuleProp; value: string };

export const TextSubtitleSlotRules = {
  root: { kind: 'always' },
} satisfies Record<keyof TextSubtitleSlots, TextSubtitleSlotVisibility>;
