// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// Slot shapes and visibility rules, for tooling that reasons about this
// component. Not part of the props API — a consumer writes `HeroSlotProps`.

import type { HeroSlotProps } from './contract';

export interface HeroSlotSlots {
  slot: unknown;
}

export type HeroSlotSlotRuleProp = keyof HeroSlotProps | 'slot';

export type HeroSlotSlotVisibility =
  | { kind: 'always' }
  | { kind: 'whenTrue'; prop: HeroSlotSlotRuleProp }
  | { kind: 'whenNotNull'; prop: HeroSlotSlotRuleProp }
  | { kind: 'whenNull'; prop: HeroSlotSlotRuleProp }
  | { kind: 'whenValue'; prop: HeroSlotSlotRuleProp; value: string };

export const HeroSlotSlotRules = {
  slot: { kind: 'always' },
} satisfies Record<keyof HeroSlotSlots, HeroSlotSlotVisibility>;
