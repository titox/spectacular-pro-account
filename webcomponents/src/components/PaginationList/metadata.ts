// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// Slot shapes and visibility rules, for tooling that reasons about this
// component. Not part of the props API — a consumer writes `PaginationListProps`.

import type { PaginationListProps } from './contract';

export interface PaginationListSlots {
  root: unknown;
}

export type PaginationListSlotRuleProp = keyof PaginationListProps | 'slot';

export type PaginationListSlotVisibility =
  | { kind: 'always' }
  | { kind: 'whenTrue'; prop: PaginationListSlotRuleProp }
  | { kind: 'whenNotNull'; prop: PaginationListSlotRuleProp }
  | { kind: 'whenNull'; prop: PaginationListSlotRuleProp }
  | { kind: 'whenValue'; prop: PaginationListSlotRuleProp; value: string };

export const PaginationListSlotRules = {
  root: { kind: 'always' },
} satisfies Record<keyof PaginationListSlots, PaginationListSlotVisibility>;
