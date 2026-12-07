// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { Search } from './scaffold';

export const SearchTag = "search" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const SearchParts = [
  "input",
  "value",
  "search",
  "clear",
] as const;

export type SearchPart = (typeof SearchParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "search": Search;
  }
}
