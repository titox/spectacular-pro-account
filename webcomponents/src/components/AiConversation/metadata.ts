// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// Slot shapes and visibility rules, for tooling that reasons about this
// component. Not part of the props API — a consumer writes `AiConversationProps`.

import type { AiConversationProps } from './contract';

export interface AiConversationSlots {
  root: unknown;
}

export type AiConversationSlotRuleProp = keyof AiConversationProps | 'content';

export type AiConversationSlotVisibility =
  | { kind: 'always' }
  | { kind: 'whenTrue'; prop: AiConversationSlotRuleProp }
  | { kind: 'whenNotNull'; prop: AiConversationSlotRuleProp }
  | { kind: 'whenNull'; prop: AiConversationSlotRuleProp }
  | { kind: 'whenValue'; prop: AiConversationSlotRuleProp; value: string };

export const AiConversationSlotRules = {
  root: { kind: 'always' },
} satisfies Record<keyof AiConversationSlots, AiConversationSlotVisibility>;
