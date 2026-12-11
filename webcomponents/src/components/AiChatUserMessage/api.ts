// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { AiChatUserMessage } from './scaffold';

export const AiChatUserMessageTag = "ai-chat-user-message" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const AiChatUserMessageParts = [
  "heyFlippyWriteMeAScriptForBuildingAnAnalagClock",
] as const;

export type AiChatUserMessagePart = (typeof AiChatUserMessageParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "ai-chat-user-message": AiChatUserMessage;
  }
}
