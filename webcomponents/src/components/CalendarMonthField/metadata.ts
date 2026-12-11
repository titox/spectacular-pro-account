// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// Slot shapes and visibility rules, for tooling that reasons about this
// component. Not part of the props API — a consumer writes `CalendarMonthFieldProps`.

import type { CalendarMonthFieldProps } from './contract';

export interface CalendarMonthFieldSlots {
  label?: string;
}

export type CalendarMonthFieldSlotRuleProp = keyof CalendarMonthFieldProps;

export type CalendarMonthFieldSlotVisibility =
  | { kind: 'always' }
  | { kind: 'whenTrue'; prop: CalendarMonthFieldSlotRuleProp }
  | { kind: 'whenNotNull'; prop: CalendarMonthFieldSlotRuleProp }
  | { kind: 'whenNull'; prop: CalendarMonthFieldSlotRuleProp }
  | { kind: 'whenValue'; prop: CalendarMonthFieldSlotRuleProp; value: string };

export const CalendarMonthFieldSlotRules = {
  label: { kind: 'whenNotNull', prop: 'label' },
} satisfies Record<keyof CalendarMonthFieldSlots, CalendarMonthFieldSlotVisibility>;
