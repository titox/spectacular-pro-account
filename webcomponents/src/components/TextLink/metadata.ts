// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// Slot shapes and visibility rules, for tooling that reasons about this
// component. Not part of the props API — a consumer writes `TextLinkProps`.

import type { TextLinkProps } from './contract';

export interface TextLinkSlots {
  root: string;
}

export type TextLinkSlotRuleProp = keyof TextLinkProps;

export type TextLinkSlotVisibility =
  | { kind: 'always' }
  | { kind: 'whenTrue'; prop: TextLinkSlotRuleProp }
  | { kind: 'whenNotNull'; prop: TextLinkSlotRuleProp }
  | { kind: 'whenNull'; prop: TextLinkSlotRuleProp }
  | { kind: 'whenValue'; prop: TextLinkSlotRuleProp; value: string };

export const TextLinkSlotRules = {
  root: { kind: 'always' },
} satisfies Record<keyof TextLinkSlots, TextLinkSlotVisibility>;
