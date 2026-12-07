// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// Slot shapes and visibility rules, for tooling that reasons about this
// component. Not part of the props API — a consumer writes `PageProductResultsProps`.

import type { PageProductResultsProps } from './contract';

export interface PageProductResultsSlots {
  slot: unknown;
  cardGrid: unknown;
}

export type PageProductResultsSlotRuleProp = keyof PageProductResultsProps | 'slot' | 'cardGrid';

export type PageProductResultsSlotVisibility =
  | { kind: 'always' }
  | { kind: 'whenTrue'; prop: PageProductResultsSlotRuleProp }
  | { kind: 'whenNotNull'; prop: PageProductResultsSlotRuleProp }
  | { kind: 'whenNull'; prop: PageProductResultsSlotRuleProp }
  | { kind: 'whenValue'; prop: PageProductResultsSlotRuleProp; value: string };

export const PageProductResultsSlotRules = {
  slot: { kind: 'always' },
  cardGrid: { kind: 'always' },
} satisfies Record<keyof PageProductResultsSlots, PageProductResultsSlotVisibility>;
