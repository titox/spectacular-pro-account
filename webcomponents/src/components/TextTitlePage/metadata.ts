// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// Slot shapes and visibility rules, for tooling that reasons about this
// component. Not part of the props API — a consumer writes `TextTitlePageProps`.

import type { TextTitlePageProps } from './contract';

export interface TextTitlePageSlots {
  root: string;
}

export type TextTitlePageSlotRuleProp = keyof TextTitlePageProps;

export type TextTitlePageSlotVisibility =
  | { kind: 'always' }
  | { kind: 'whenTrue'; prop: TextTitlePageSlotRuleProp }
  | { kind: 'whenNotNull'; prop: TextTitlePageSlotRuleProp }
  | { kind: 'whenNull'; prop: TextTitlePageSlotRuleProp }
  | { kind: 'whenValue'; prop: TextTitlePageSlotRuleProp; value: string };

export const TextTitlePageSlotRules = {
  root: { kind: 'always' },
} satisfies Record<keyof TextTitlePageSlots, TextTitlePageSlotVisibility>;
