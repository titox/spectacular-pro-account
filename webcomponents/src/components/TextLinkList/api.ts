// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { TextLinkList } from './scaffold';

export const TextLinkListTag = "text-link-list" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const TextLinkListParts = [
  "title",
  "textStrong",
  "slot",
] as const;

export type TextLinkListPart = (typeof TextLinkListParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "text-link-list": TextLinkList;
  }
}
