// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { PaginationGap } from './scaffold';

export const PaginationGapTag = "pagination-gap" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const PaginationGapParts = [
  "",
] as const;

export type PaginationGapPart = (typeof PaginationGapParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "pagination-gap": PaginationGap;
  }
}
