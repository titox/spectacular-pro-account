// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// Slot shapes and visibility rules, for tooling that reasons about this
// component. Not part of the props API — a consumer writes `TextTitleHeroProps`.

import type { TextTitleHeroProps } from './contract';

export interface TextTitleHeroSlots {
  root: string;
}

export type TextTitleHeroSlotRuleProp = keyof TextTitleHeroProps;

export type TextTitleHeroSlotVisibility =
  | { kind: 'always' }
  | { kind: 'whenTrue'; prop: TextTitleHeroSlotRuleProp }
  | { kind: 'whenNotNull'; prop: TextTitleHeroSlotRuleProp }
  | { kind: 'whenNull'; prop: TextTitleHeroSlotRuleProp }
  | { kind: 'whenValue'; prop: TextTitleHeroSlotRuleProp; value: string };

export const TextTitleHeroSlotRules = {
  root: { kind: 'always' },
} satisfies Record<keyof TextTitleHeroSlots, TextTitleHeroSlotVisibility>;
