// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { AiSidebar } from './scaffold';

export const AiSidebarTag = "ai-sidebar" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const AiSidebarParts = [
  "block",
  "menu",
  "flippyChats",
  "search",
  "messageCircle",
  "plusCircle",
  "chats",
  "avatar",
  "flippyFigmaCom",
] as const;

export type AiSidebarPart = (typeof AiSidebarParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "ai-sidebar": AiSidebar;
  }
}
