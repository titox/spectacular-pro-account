// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { PricingCard } from './scaffold';

export const PricingCardTag = "pricing-card" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const PricingCardParts = [
  "top",
  "textHeading",
  "textPrice",
  "textList",
  "button",
  "title",
] as const;

export type PricingCardPart = (typeof PricingCardParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "pricing-card": PricingCard;
  }
}
