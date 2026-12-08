// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// Slot shapes and visibility rules, for tooling that reasons about this
// component. Not part of the props API — a consumer writes `TextPriceProps`.

import type { TextPriceProps } from './contract';

export interface TextPriceSlots {
  "50": string;
  "": string;
  mo?: string;
}

export type TextPriceSlotRuleProp = keyof TextPriceProps;

export type TextPriceSlotVisibility =
  | { kind: 'always' }
  | { kind: 'whenTrue'; prop: TextPriceSlotRuleProp }
  | { kind: 'whenNotNull'; prop: TextPriceSlotRuleProp }
  | { kind: 'whenNull'; prop: TextPriceSlotRuleProp }
  | { kind: 'whenValue'; prop: TextPriceSlotRuleProp; value: string };

export const TextPriceSlotRules = {
  "50": { kind: 'always' },
  "": { kind: 'always' },
  mo: { kind: 'whenNotNull', prop: 'label' },
} satisfies Record<keyof TextPriceSlots, TextPriceSlotVisibility>;
