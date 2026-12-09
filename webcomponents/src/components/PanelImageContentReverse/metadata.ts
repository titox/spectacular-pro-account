// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// Slot shapes and visibility rules, for tooling that reasons about this
// component. Not part of the props API — a consumer writes `PanelImageContentReverseProps`.

import type { PanelImageContentReverseProps } from './contract';

export interface PanelImageContentReverseSlots {
  textContentFlow: unknown;
}

export type PanelImageContentReverseSlotRuleProp = keyof PanelImageContentReverseProps | 'textContentFlow';

export type PanelImageContentReverseSlotVisibility =
  | { kind: 'always' }
  | { kind: 'whenTrue'; prop: PanelImageContentReverseSlotRuleProp }
  | { kind: 'whenNotNull'; prop: PanelImageContentReverseSlotRuleProp }
  | { kind: 'whenNull'; prop: PanelImageContentReverseSlotRuleProp }
  | { kind: 'whenValue'; prop: PanelImageContentReverseSlotRuleProp; value: string };

export const PanelImageContentReverseSlotRules = {
  textContentFlow: { kind: 'always' },
} satisfies Record<keyof PanelImageContentReverseSlots, PanelImageContentReverseSlotVisibility>;
