// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { AiChatbot } from './scaffold';

export const AiChatbotTag = "ai-chatbot" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const AiChatbotParts = [
  "sidebar",
  "block",
  "conversation",
  "aiChatBox",
] as const;

export type AiChatbotPart = (typeof AiChatbotParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "ai-chatbot": AiChatbot;
  }
}
