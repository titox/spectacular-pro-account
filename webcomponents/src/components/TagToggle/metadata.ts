// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// Slot shapes and visibility rules, for tooling that reasons about this
// component. Not part of the props API — a consumer writes `TagToggleProps`.

import type { TagToggleProps } from './contract';

export interface TagToggleSlots {
  title: string;
}

export type TagToggleSlotRuleProp = keyof TagToggleProps;

export type TagToggleSlotVisibility =
  | { kind: 'always' }
  | { kind: 'whenTrue'; prop: TagToggleSlotRuleProp }
  | { kind: 'whenNotNull'; prop: TagToggleSlotRuleProp }
  | { kind: 'whenNull'; prop: TagToggleSlotRuleProp }
  | { kind: 'whenValue'; prop: TagToggleSlotRuleProp; value: string };

export const TagToggleSlotRules = {
  title: { kind: 'always' },
} satisfies Record<keyof TagToggleSlots, TagToggleSlotVisibility>;
