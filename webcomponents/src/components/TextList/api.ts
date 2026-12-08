// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { TextList } from './scaffold';

export const TextListTag = "text-list" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const TextListParts = [
  "title",
  "textStrong",
  "slot",
] as const;

export type TextListPart = (typeof TextListParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "text-list": TextList;
  }
}
