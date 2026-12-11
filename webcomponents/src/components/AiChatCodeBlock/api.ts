// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { AiChatCodeBlock } from './scaffold';

export const AiChatCodeBlockTag = "ai-chat-code-block" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const AiChatCodeBlockParts = [
  "lineNumber",
  "12345678910111213141516171819202122232425262728293031",
  "code",
] as const;

export type AiChatCodeBlockPart = (typeof AiChatCodeBlockParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "ai-chat-code-block": AiChatCodeBlock;
  }
}
