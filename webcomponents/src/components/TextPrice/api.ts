// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { TextPrice } from './scaffold';

export const TextPriceTag = "text-price" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const TextPriceParts = [
  "50",
  "price",
  "",
  "mo",
] as const;

export type TextPricePart = (typeof TextPriceParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "text-price": TextPrice;
  }
}
