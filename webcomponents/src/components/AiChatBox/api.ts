// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { AiChatBox } from './scaffold';

export const AiChatBoxTag = "ai-chat-box" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const AiChatBoxParts = [
  "whatWouldYouLikeToKnow",
  "block",
  "iconButton",
] as const;

export type AiChatBoxPart = (typeof AiChatBoxParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "ai-chat-box": AiChatBox;
  }
}
