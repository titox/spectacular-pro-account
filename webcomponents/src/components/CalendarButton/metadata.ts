// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// Slot shapes and visibility rules, for tooling that reasons about this
// component. Not part of the props API — a consumer writes `CalendarButtonProps`.

import type { CalendarButtonProps } from './contract';

export interface CalendarButtonSlots {
  dayPicker: string;
}

export type CalendarButtonSlotRuleProp = keyof CalendarButtonProps;

export type CalendarButtonSlotVisibility =
  | { kind: 'always' }
  | { kind: 'whenTrue'; prop: CalendarButtonSlotRuleProp }
  | { kind: 'whenNotNull'; prop: CalendarButtonSlotRuleProp }
  | { kind: 'whenNull'; prop: CalendarButtonSlotRuleProp }
  | { kind: 'whenValue'; prop: CalendarButtonSlotRuleProp; value: string };

export const CalendarButtonSlotRules = {
  dayPicker: { kind: 'always' },
} satisfies Record<keyof CalendarButtonSlots, CalendarButtonSlotVisibility>;
