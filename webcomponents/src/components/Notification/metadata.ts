// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// Slot shapes and visibility rules, for tooling that reasons about this
// component. Not part of the props API — a consumer writes `NotificationProps`.

import type { NotificationProps } from './contract';

export interface NotificationSlots {
  title2: unknown;
}

export type NotificationSlotRuleProp = keyof NotificationProps | 'title2';

export type NotificationSlotVisibility =
  | { kind: 'always' }
  | { kind: 'whenTrue'; prop: NotificationSlotRuleProp }
  | { kind: 'whenNotNull'; prop: NotificationSlotRuleProp }
  | { kind: 'whenNull'; prop: NotificationSlotRuleProp }
  | { kind: 'whenValue'; prop: NotificationSlotRuleProp; value: string };

export const NotificationSlotRules = {
  title2: { kind: 'always' },
} satisfies Record<keyof NotificationSlots, NotificationSlotVisibility>;
