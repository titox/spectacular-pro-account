// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// Slot shapes and visibility rules, for tooling that reasons about this
// component. Not part of the props API — a consumer writes `SliderFieldProps`.

import type { SliderFieldProps } from './contract';

export interface SliderFieldSlots {
  label: string;
  description?: string;
}

export type SliderFieldSlotRuleProp = keyof SliderFieldProps;

export type SliderFieldSlotVisibility =
  | { kind: 'always' }
  | { kind: 'whenTrue'; prop: SliderFieldSlotRuleProp }
  | { kind: 'whenNotNull'; prop: SliderFieldSlotRuleProp }
  | { kind: 'whenNull'; prop: SliderFieldSlotRuleProp }
  | { kind: 'whenValue'; prop: SliderFieldSlotRuleProp; value: string };

export const SliderFieldSlotRules = {
  label: { kind: 'always' },
  description: { kind: 'whenNotNull', prop: 'description' },
} satisfies Record<keyof SliderFieldSlots, SliderFieldSlotVisibility>;
