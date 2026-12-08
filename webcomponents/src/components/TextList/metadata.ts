// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// Slot shapes and visibility rules, for tooling that reasons about this
// component. Not part of the props API — a consumer writes `TextListProps`.

import type { TextListProps } from './contract';

export interface TextListSlots {
  slot: unknown;
}

export type TextListSlotRuleProp = keyof TextListProps | 'slot';

export type TextListSlotVisibility =
  | { kind: 'always' }
  | { kind: 'whenTrue'; prop: TextListSlotRuleProp }
  | { kind: 'whenNotNull'; prop: TextListSlotRuleProp }
  | { kind: 'whenNull'; prop: TextListSlotRuleProp }
  | { kind: 'whenValue'; prop: TextListSlotRuleProp; value: string };

export const TextListSlotRules = {
  slot: { kind: 'always' },
} satisfies Record<keyof TextListSlots, TextListSlotVisibility>;
