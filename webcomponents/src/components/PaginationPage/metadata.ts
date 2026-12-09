// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// Slot shapes and visibility rules, for tooling that reasons about this
// component. Not part of the props API — a consumer writes `PaginationPageProps`.

import type { PaginationPageProps } from './contract';

export interface PaginationPageSlots {
  "1": string;
}

export type PaginationPageSlotRuleProp = keyof PaginationPageProps;

export type PaginationPageSlotVisibility =
  | { kind: 'always' }
  | { kind: 'whenTrue'; prop: PaginationPageSlotRuleProp }
  | { kind: 'whenNotNull'; prop: PaginationPageSlotRuleProp }
  | { kind: 'whenNull'; prop: PaginationPageSlotRuleProp }
  | { kind: 'whenValue'; prop: PaginationPageSlotRuleProp; value: string };

export const PaginationPageSlotRules = {
  "1": { kind: 'always' },
} satisfies Record<keyof PaginationPageSlots, PaginationPageSlotVisibility>;
