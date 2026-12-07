// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// Slot shapes and visibility rules, for tooling that reasons about this
// component. Not part of the props API — a consumer writes `TagProps`.

import type { TagProps } from './contract';

export interface TagSlots {
  tag: string;
}

export type TagSlotRuleProp = keyof TagProps;

export type TagSlotVisibility =
  | { kind: 'always' }
  | { kind: 'whenTrue'; prop: TagSlotRuleProp }
  | { kind: 'whenNotNull'; prop: TagSlotRuleProp }
  | { kind: 'whenNull'; prop: TagSlotRuleProp }
  | { kind: 'whenValue'; prop: TagSlotRuleProp; value: string };

export const TagSlotRules = {
  tag: { kind: 'always' },
} satisfies Record<keyof TagSlots, TagSlotVisibility>;
