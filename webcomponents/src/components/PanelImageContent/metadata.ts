// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// Slot shapes and visibility rules, for tooling that reasons about this
// component. Not part of the props API — a consumer writes `PanelImageContentProps`.

import type { PanelImageContentProps } from './contract';

export interface PanelImageContentSlots {
  textContentFlow: unknown;
}

export type PanelImageContentSlotRuleProp = keyof PanelImageContentProps | 'textContentFlow';

export type PanelImageContentSlotVisibility =
  | { kind: 'always' }
  | { kind: 'whenTrue'; prop: PanelImageContentSlotRuleProp }
  | { kind: 'whenNotNull'; prop: PanelImageContentSlotRuleProp }
  | { kind: 'whenNull'; prop: PanelImageContentSlotRuleProp }
  | { kind: 'whenValue'; prop: PanelImageContentSlotRuleProp; value: string };

export const PanelImageContentSlotRules = {
  textContentFlow: { kind: 'always' },
} satisfies Record<keyof PanelImageContentSlots, PanelImageContentSlotVisibility>;
