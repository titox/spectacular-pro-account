// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// Slot shapes and visibility rules, for tooling that reasons about this
// component. Not part of the props API — a consumer writes `TextListItemProps`.

import type { TextListItemProps } from './contract';

export interface TextListItemSlots {
  root: string;
}

export type TextListItemSlotRuleProp = keyof TextListItemProps;

export type TextListItemSlotVisibility =
  | { kind: 'always' }
  | { kind: 'whenTrue'; prop: TextListItemSlotRuleProp }
  | { kind: 'whenNotNull'; prop: TextListItemSlotRuleProp }
  | { kind: 'whenNull'; prop: TextListItemSlotRuleProp }
  | { kind: 'whenValue'; prop: TextListItemSlotRuleProp; value: string };

export const TextListItemSlotRules = {
  root: { kind: 'always' },
} satisfies Record<keyof TextListItemSlots, TextListItemSlotVisibility>;
