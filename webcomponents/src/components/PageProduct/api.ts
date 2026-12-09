// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { PageProduct } from './scaffold';

export const PageProductTag = "page-product" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const PageProductParts = [
  "section",
  "image",
  "column",
  "iconButton",
] as const;

export type PageProductPart = (typeof PageProductParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "page-product": PageProduct;
  }
}
