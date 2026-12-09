// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { PaginationPage } from './scaffold';

export const PaginationPageTag = "pagination-page" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const PaginationPageParts = [
  "1",
] as const;

export type PaginationPagePart = (typeof PaginationPageParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "pagination-page": PaginationPage;
  }
}
