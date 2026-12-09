// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// Slot shapes and visibility rules, for tooling that reasons about this
// component. Not part of the props API — a consumer writes `ButtonDangerProps`.

import type { ButtonDangerProps } from './contract';

export interface ButtonDangerSlots {
  button: string;
}

export type ButtonDangerSlotRuleProp = keyof ButtonDangerProps;

export type ButtonDangerSlotVisibility =
  | { kind: 'always' }
  | { kind: 'whenTrue'; prop: ButtonDangerSlotRuleProp }
  | { kind: 'whenNotNull'; prop: ButtonDangerSlotRuleProp }
  | { kind: 'whenNull'; prop: ButtonDangerSlotRuleProp }
  | { kind: 'whenValue'; prop: ButtonDangerSlotRuleProp; value: string };

export const ButtonDangerSlotRules = {
  button: { kind: 'always' },
} satisfies Record<keyof ButtonDangerSlots, ButtonDangerSlotVisibility>;
