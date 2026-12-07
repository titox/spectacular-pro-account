// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// Slot shapes and visibility rules, for tooling that reasons about this
// component. Not part of the props API — a consumer writes `TextContentTitleProps`.

import type { TextContentTitleProps } from './contract';

export interface TextContentTitleSlots {
  title: string;
  subtitle?: string;
}

export type TextContentTitleSlotRuleProp = keyof TextContentTitleProps;

export type TextContentTitleSlotVisibility =
  | { kind: 'always' }
  | { kind: 'whenTrue'; prop: TextContentTitleSlotRuleProp }
  | { kind: 'whenNotNull'; prop: TextContentTitleSlotRuleProp }
  | { kind: 'whenNull'; prop: TextContentTitleSlotRuleProp }
  | { kind: 'whenValue'; prop: TextContentTitleSlotRuleProp; value: string };

export const TextContentTitleSlotRules = {
  title: { kind: 'always' },
  subtitle: { kind: 'whenNotNull', prop: 'subtitle' },
} satisfies Record<keyof TextContentTitleSlots, TextContentTitleSlotVisibility>;
