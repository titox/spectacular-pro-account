// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// Slot shapes and visibility rules, for tooling that reasons about this
// component. Not part of the props API — a consumer writes `CardSlotProps`.

import type { CardSlotProps } from './contract';

export interface CardSlotSlots {
  slot: unknown;
}

export type CardSlotSlotRuleProp = keyof CardSlotProps | 'slot';

export type CardSlotSlotVisibility =
  | { kind: 'always' }
  | { kind: 'whenTrue'; prop: CardSlotSlotRuleProp }
  | { kind: 'whenNotNull'; prop: CardSlotSlotRuleProp }
  | { kind: 'whenNull'; prop: CardSlotSlotRuleProp }
  | { kind: 'whenValue'; prop: CardSlotSlotRuleProp; value: string };

export const CardSlotSlotRules = {
  slot: { kind: 'always' },
} satisfies Record<keyof CardSlotSlots, CardSlotSlotVisibility>;
