// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { PaginationNext } from './scaffold';

export const PaginationNextTag = "pagination-next" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const PaginationNextParts = [
  "next",
  "arrowRight",
] as const;

export type PaginationNextPart = (typeof PaginationNextParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "pagination-next": PaginationNext;
  }
}
