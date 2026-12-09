// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// Slot shapes and visibility rules, for tooling that reasons about this
// component. Not part of the props API — a consumer writes `FormSlotProps`.

import type { FormSlotProps } from './contract';

export interface FormSlotSlots {
  slot: unknown;
}

export type FormSlotSlotRuleProp = keyof FormSlotProps | 'slot';

export type FormSlotSlotVisibility =
  | { kind: 'always' }
  | { kind: 'whenTrue'; prop: FormSlotSlotRuleProp }
  | { kind: 'whenNotNull'; prop: FormSlotSlotRuleProp }
  | { kind: 'whenNull'; prop: FormSlotSlotRuleProp }
  | { kind: 'whenValue'; prop: FormSlotSlotRuleProp; value: string };

export const FormSlotSlotRules = {
  slot: { kind: 'always' },
} satisfies Record<keyof FormSlotSlots, FormSlotSlotVisibility>;
