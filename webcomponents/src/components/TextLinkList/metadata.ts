// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// Slot shapes and visibility rules, for tooling that reasons about this
// component. Not part of the props API — a consumer writes `TextLinkListProps`.

import type { TextLinkListProps } from './contract';

export interface TextLinkListSlots {
  slot: unknown;
}

export type TextLinkListSlotRuleProp = keyof TextLinkListProps | 'slot';

export type TextLinkListSlotVisibility =
  | { kind: 'always' }
  | { kind: 'whenTrue'; prop: TextLinkListSlotRuleProp }
  | { kind: 'whenNotNull'; prop: TextLinkListSlotRuleProp }
  | { kind: 'whenNull'; prop: TextLinkListSlotRuleProp }
  | { kind: 'whenValue'; prop: TextLinkListSlotRuleProp; value: string };

export const TextLinkListSlotRules = {
  slot: { kind: 'always' },
} satisfies Record<keyof TextLinkListSlots, TextLinkListSlotVisibility>;
