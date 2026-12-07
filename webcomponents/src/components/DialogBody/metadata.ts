// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// Slot shapes and visibility rules, for tooling that reasons about this
// component. Not part of the props API — a consumer writes `DialogBodyProps`.

import type { DialogBodyProps } from './contract';

export interface DialogBodySlots {
  slot: unknown;
  layer?: unknown;
}

export type DialogBodySlotRuleProp = keyof DialogBodyProps | 'slot' | 'layer';

export type DialogBodySlotVisibility =
  | { kind: 'always' }
  | { kind: 'whenTrue'; prop: DialogBodySlotRuleProp }
  | { kind: 'whenNotNull'; prop: DialogBodySlotRuleProp }
  | { kind: 'whenNull'; prop: DialogBodySlotRuleProp }
  | { kind: 'whenValue'; prop: DialogBodySlotRuleProp; value: string };

export const DialogBodySlotRules = {
  slot: { kind: 'always' },
  layer: { kind: 'whenValue', prop: 'type', value: "Sheet" },
} satisfies Record<keyof DialogBodySlots, DialogBodySlotVisibility>;
