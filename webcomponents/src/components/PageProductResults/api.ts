// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { PageProductResults } from './scaffold';

export const PageProductResultsTag = "page-product-results" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const PageProductResultsParts = [
  "filterMenu",
  "slot",
  "sectionProductGrid",
  "filterBar",
  "searchFilter",
  "iconButton",
  "search",
  "tagToggleGroup",
  "cardGrid",
] as const;

export type PageProductResultsPart = (typeof PageProductResultsParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "page-product-results": PageProductResults;
  }
}
