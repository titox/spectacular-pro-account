// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// Slot shapes and visibility rules, for tooling that reasons about this
// component. Not part of the props API — a consumer writes `AccordionProps`.

import type { AccordionProps } from './contract';

export interface AccordionSlots {
  items: unknown;
}

export type AccordionSlotRuleProp = keyof AccordionProps | 'items';

export type AccordionSlotVisibility =
  | { kind: 'always' }
  | { kind: 'whenTrue'; prop: AccordionSlotRuleProp }
  | { kind: 'whenNotNull'; prop: AccordionSlotRuleProp }
  | { kind: 'whenNull'; prop: AccordionSlotRuleProp }
  | { kind: 'whenValue'; prop: AccordionSlotRuleProp; value: string };

export const AccordionSlotRules = {
  items: { kind: 'always' },
} satisfies Record<keyof AccordionSlots, AccordionSlotVisibility>;
