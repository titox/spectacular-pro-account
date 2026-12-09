// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// Slot shapes and visibility rules, for tooling that reasons about this
// component. Not part of the props API — a consumer writes `CardGridPricingProps`.

import type { CardGridPricingProps } from './contract';

export interface CardGridPricingSlots {
  cardGrid: unknown;
}

export type CardGridPricingSlotRuleProp = keyof CardGridPricingProps | 'cardGrid';

export type CardGridPricingSlotVisibility =
  | { kind: 'always' }
  | { kind: 'whenTrue'; prop: CardGridPricingSlotRuleProp }
  | { kind: 'whenNotNull'; prop: CardGridPricingSlotRuleProp }
  | { kind: 'whenNull'; prop: CardGridPricingSlotRuleProp }
  | { kind: 'whenValue'; prop: CardGridPricingSlotRuleProp; value: string };

export const CardGridPricingSlotRules = {
  cardGrid: { kind: 'always' },
} satisfies Record<keyof CardGridPricingSlots, CardGridPricingSlotVisibility>;
