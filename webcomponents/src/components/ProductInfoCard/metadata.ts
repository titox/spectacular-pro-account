// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// Slot shapes and visibility rules, for tooling that reasons about this
// component. Not part of the props API — a consumer writes `ProductInfoCardProps`.

import type { ProductInfoCardProps } from './contract';

export interface ProductInfoCardSlots {
  body: unknown;
}

export type ProductInfoCardSlotRuleProp = keyof ProductInfoCardProps | 'body';

export type ProductInfoCardSlotVisibility =
  | { kind: 'always' }
  | { kind: 'whenTrue'; prop: ProductInfoCardSlotRuleProp }
  | { kind: 'whenNotNull'; prop: ProductInfoCardSlotRuleProp }
  | { kind: 'whenNull'; prop: ProductInfoCardSlotRuleProp }
  | { kind: 'whenValue'; prop: ProductInfoCardSlotRuleProp; value: string };

export const ProductInfoCardSlotRules = {
  body: { kind: 'always' },
} satisfies Record<keyof ProductInfoCardSlots, ProductInfoCardSlotVisibility>;
