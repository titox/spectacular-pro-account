// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// Slot shapes and visibility rules, for tooling that reasons about this
// component. Not part of the props API — a consumer writes `CardGridIconProps`.

import type { CardGridIconProps } from './contract';

export interface CardGridIconSlots {
  cards: unknown;
}

export type CardGridIconSlotRuleProp = keyof CardGridIconProps | 'cards';

export type CardGridIconSlotVisibility =
  | { kind: 'always' }
  | { kind: 'whenTrue'; prop: CardGridIconSlotRuleProp }
  | { kind: 'whenNotNull'; prop: CardGridIconSlotRuleProp }
  | { kind: 'whenNull'; prop: CardGridIconSlotRuleProp }
  | { kind: 'whenValue'; prop: CardGridIconSlotRuleProp; value: string };

export const CardGridIconSlotRules = {
  cards: { kind: 'always' },
} satisfies Record<keyof CardGridIconSlots, CardGridIconSlotVisibility>;
