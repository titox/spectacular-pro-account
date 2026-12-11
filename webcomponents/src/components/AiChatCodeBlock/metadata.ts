// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// Slot shapes and visibility rules, for tooling that reasons about this
// component. Not part of the props API — a consumer writes `AiChatCodeBlockProps`.

import type { AiChatCodeBlockProps } from './contract';

export interface AiChatCodeBlockSlots {
  code: unknown;
}

export type AiChatCodeBlockSlotRuleProp = keyof AiChatCodeBlockProps | 'code';

export type AiChatCodeBlockSlotVisibility =
  | { kind: 'always' }
  | { kind: 'whenTrue'; prop: AiChatCodeBlockSlotRuleProp }
  | { kind: 'whenNotNull'; prop: AiChatCodeBlockSlotRuleProp }
  | { kind: 'whenNull'; prop: AiChatCodeBlockSlotRuleProp }
  | { kind: 'whenValue'; prop: AiChatCodeBlockSlotRuleProp; value: string };

export const AiChatCodeBlockSlotRules = {
  code: { kind: 'always' },
} satisfies Record<keyof AiChatCodeBlockSlots, AiChatCodeBlockSlotVisibility>;
