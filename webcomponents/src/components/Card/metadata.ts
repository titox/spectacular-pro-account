// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// Slot shapes and visibility rules, for tooling that reasons about this
// component. Not part of the props API — a consumer writes `CardProps`.

import type { CardProps } from './contract';

export interface CardSlots {
  body2: unknown;
}

export type CardSlotRuleProp = keyof CardProps | 'body2';

export type CardSlotVisibility =
  | { kind: 'always' }
  | { kind: 'whenTrue'; prop: CardSlotRuleProp }
  | { kind: 'whenNotNull'; prop: CardSlotRuleProp }
  | { kind: 'whenNull'; prop: CardSlotRuleProp }
  | { kind: 'whenValue'; prop: CardSlotRuleProp; value: string };

export const CardSlotRules = {
  body2: { kind: 'always' },
} satisfies Record<keyof CardSlots, CardSlotVisibility>;
