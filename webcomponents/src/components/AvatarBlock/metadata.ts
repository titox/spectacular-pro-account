// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// Slot shapes and visibility rules, for tooling that reasons about this
// component. Not part of the props API — a consumer writes `AvatarBlockProps`.

import type { AvatarBlockProps } from './contract';

export interface AvatarBlockSlots {
  title: string;
  description: string;
}

export type AvatarBlockSlotRuleProp = keyof AvatarBlockProps;

export type AvatarBlockSlotVisibility =
  | { kind: 'always' }
  | { kind: 'whenTrue'; prop: AvatarBlockSlotRuleProp }
  | { kind: 'whenNotNull'; prop: AvatarBlockSlotRuleProp }
  | { kind: 'whenNull'; prop: AvatarBlockSlotRuleProp }
  | { kind: 'whenValue'; prop: AvatarBlockSlotRuleProp; value: string };

export const AvatarBlockSlotRules = {
  title: { kind: 'always' },
  description: { kind: 'always' },
} satisfies Record<keyof AvatarBlockSlots, AvatarBlockSlotVisibility>;
