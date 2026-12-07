// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// Slot shapes and visibility rules, for tooling that reasons about this
// component. Not part of the props API — a consumer writes `TagToggleGroupProps`.

import type { TagToggleGroupProps } from './contract';

export interface TagToggleGroupSlots {
  root: unknown;
}

export type TagToggleGroupSlotRuleProp = keyof TagToggleGroupProps | 'slot';

export type TagToggleGroupSlotVisibility =
  | { kind: 'always' }
  | { kind: 'whenTrue'; prop: TagToggleGroupSlotRuleProp }
  | { kind: 'whenNotNull'; prop: TagToggleGroupSlotRuleProp }
  | { kind: 'whenNull'; prop: TagToggleGroupSlotRuleProp }
  | { kind: 'whenValue'; prop: TagToggleGroupSlotRuleProp; value: string };

export const TagToggleGroupSlotRules = {
  root: { kind: 'always' },
} satisfies Record<keyof TagToggleGroupSlots, TagToggleGroupSlotVisibility>;
