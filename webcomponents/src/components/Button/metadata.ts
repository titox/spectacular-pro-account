// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// Slot shapes and visibility rules, for tooling that reasons about this
// component. Not part of the props API — a consumer writes `ButtonProps`.

import type { ButtonProps } from './contract';

export interface ButtonSlots {
  button: string;
}

export type ButtonSlotRuleProp = keyof ButtonProps;

export type ButtonSlotVisibility =
  | { kind: 'always' }
  | { kind: 'whenTrue'; prop: ButtonSlotRuleProp }
  | { kind: 'whenNotNull'; prop: ButtonSlotRuleProp }
  | { kind: 'whenNull'; prop: ButtonSlotRuleProp }
  | { kind: 'whenValue'; prop: ButtonSlotRuleProp; value: string };

export const ButtonSlotRules = {
  button: { kind: 'always' },
} satisfies Record<keyof ButtonSlots, ButtonSlotVisibility>;
