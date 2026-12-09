// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// Slot shapes and visibility rules, for tooling that reasons about this
// component. Not part of the props API — a consumer writes `TextLinkListItemProps`.

import type { TextLinkListItemProps } from './contract';

export interface TextLinkListItemSlots {
  root: string;
}

export type TextLinkListItemSlotRuleProp = keyof TextLinkListItemProps;

export type TextLinkListItemSlotVisibility =
  | { kind: 'always' }
  | { kind: 'whenTrue'; prop: TextLinkListItemSlotRuleProp }
  | { kind: 'whenNotNull'; prop: TextLinkListItemSlotRuleProp }
  | { kind: 'whenNull'; prop: TextLinkListItemSlotRuleProp }
  | { kind: 'whenValue'; prop: TextLinkListItemSlotRuleProp; value: string };

export const TextLinkListItemSlotRules = {
  root: { kind: 'always' },
} satisfies Record<keyof TextLinkListItemSlots, TextLinkListItemSlotVisibility>;
