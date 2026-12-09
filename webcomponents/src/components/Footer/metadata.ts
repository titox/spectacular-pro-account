// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// Slot shapes and visibility rules, for tooling that reasons about this
// component. Not part of the props API — a consumer writes `FooterProps`.

import type { FooterProps } from './contract';

export interface FooterSlots {
  title: unknown;
  slot: unknown;
}

export type FooterSlotRuleProp = keyof FooterProps | 'slot' | 'title';

export type FooterSlotVisibility =
  | { kind: 'always' }
  | { kind: 'whenTrue'; prop: FooterSlotRuleProp }
  | { kind: 'whenNotNull'; prop: FooterSlotRuleProp }
  | { kind: 'whenNull'; prop: FooterSlotRuleProp }
  | { kind: 'whenValue'; prop: FooterSlotRuleProp; value: string };

export const FooterSlotRules = {
  title: { kind: 'always' },
  slot: { kind: 'always' },
} satisfies Record<keyof FooterSlots, FooterSlotVisibility>;
