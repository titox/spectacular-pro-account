// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { CardGridPricing } from './scaffold';

export const CardGridPricingTag = "card-grid-pricing" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const CardGridPricingParts = [
  "navigationPillList",
  "cardGrid",
] as const;

export type CardGridPricingPart = (typeof CardGridPricingParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "card-grid-pricing": CardGridPricing;
  }
}
