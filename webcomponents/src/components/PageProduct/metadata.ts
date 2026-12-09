// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// Slot shapes and visibility rules, for tooling that reasons about this
// component. Not part of the props API — a consumer writes `PageProductProps`.

import type { PageProductProps } from './contract';

export interface PageProductSlots {
  column: unknown;
}

export type PageProductSlotRuleProp = keyof PageProductProps | 'column';

export type PageProductSlotVisibility =
  | { kind: 'always' }
  | { kind: 'whenTrue'; prop: PageProductSlotRuleProp }
  | { kind: 'whenNotNull'; prop: PageProductSlotRuleProp }
  | { kind: 'whenNull'; prop: PageProductSlotRuleProp }
  | { kind: 'whenValue'; prop: PageProductSlotRuleProp; value: string };

export const PageProductSlotRules = {
  column: { kind: 'always' },
} satisfies Record<keyof PageProductSlots, PageProductSlotVisibility>;
