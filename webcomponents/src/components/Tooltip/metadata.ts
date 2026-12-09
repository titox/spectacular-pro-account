// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// Slot shapes and visibility rules, for tooling that reasons about this
// component. Not part of the props API — a consumer writes `TooltipProps`.

import type { TooltipProps } from './contract';

export interface TooltipSlots {
  slot: unknown;
}

export type TooltipSlotRuleProp = keyof TooltipProps | 'slot';

export type TooltipSlotVisibility =
  | { kind: 'always' }
  | { kind: 'whenTrue'; prop: TooltipSlotRuleProp }
  | { kind: 'whenNotNull'; prop: TooltipSlotRuleProp }
  | { kind: 'whenNull'; prop: TooltipSlotRuleProp }
  | { kind: 'whenValue'; prop: TooltipSlotRuleProp; value: string };

export const TooltipSlotRules = {
  slot: { kind: 'always' },
} satisfies Record<keyof TooltipSlots, TooltipSlotVisibility>;
