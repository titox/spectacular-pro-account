// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { ProductInfoCard } from './scaffold';

export const ProductInfoCardTag = "product-info-card" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const ProductInfoCardParts = [
  "image",
  "body",
] as const;

export type ProductInfoCardPart = (typeof ProductInfoCardParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "product-info-card": ProductInfoCard;
  }
}
