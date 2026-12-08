// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// Slot shapes and visibility rules, for tooling that reasons about this
// component. Not part of the props API — a consumer writes `AvatarProps`.

import type { AvatarProps } from './contract';

export interface AvatarSlots {
  initials?: string;
}

export type AvatarSlotRuleProp = keyof AvatarProps;

export type AvatarSlotVisibility =
  | { kind: 'always' }
  | { kind: 'whenTrue'; prop: AvatarSlotRuleProp }
  | { kind: 'whenNotNull'; prop: AvatarSlotRuleProp }
  | { kind: 'whenNull'; prop: AvatarSlotRuleProp }
  | { kind: 'whenValue'; prop: AvatarSlotRuleProp; value: string };

export const AvatarSlotRules = {
  initials: { kind: 'whenValue', prop: 'type', value: "Initial" },
} satisfies Record<keyof AvatarSlots, AvatarSlotVisibility>;
