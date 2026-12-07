// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// Slot shapes and visibility rules, for tooling that reasons about this
// component. Not part of the props API — a consumer writes `SearchProps`.

import type { SearchProps } from './contract';

export interface SearchSlots {
  value: string;
}

export type SearchSlotRuleProp = keyof SearchProps;

export type SearchSlotVisibility =
  | { kind: 'always' }
  | { kind: 'whenTrue'; prop: SearchSlotRuleProp }
  | { kind: 'whenNotNull'; prop: SearchSlotRuleProp }
  | { kind: 'whenNull'; prop: SearchSlotRuleProp }
  | { kind: 'whenValue'; prop: SearchSlotRuleProp; value: string };

export const SearchSlotRules = {
  value: { kind: 'always' },
} satisfies Record<keyof SearchSlots, SearchSlotVisibility>;
