// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// Slot shapes and visibility rules, for tooling that reasons about this
// component. Not part of the props API — a consumer writes `AccordionItemProps`.

import type { AccordionItemProps } from './contract';

export interface AccordionItemSlots {
  title: string;
  body?: string;
}

export type AccordionItemSlotRuleProp = keyof AccordionItemProps;

export type AccordionItemSlotVisibility =
  | { kind: 'always' }
  | { kind: 'whenTrue'; prop: AccordionItemSlotRuleProp }
  | { kind: 'whenNotNull'; prop: AccordionItemSlotRuleProp }
  | { kind: 'whenNull'; prop: AccordionItemSlotRuleProp }
  | { kind: 'whenValue'; prop: AccordionItemSlotRuleProp; value: string };

export const AccordionItemSlotRules = {
  title: { kind: 'always' },
  body: { kind: 'whenValue', prop: 'state', value: "Open" },
} satisfies Record<keyof AccordionItemSlots, AccordionItemSlotVisibility>;
