// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { PaginationPrevious } from './scaffold';

export const PaginationPreviousTag = "pagination-previous" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const PaginationPreviousParts = [
  "arrowLeft",
  "previous",
] as const;

export type PaginationPreviousPart = (typeof PaginationPreviousParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "pagination-previous": PaginationPrevious;
  }
}
