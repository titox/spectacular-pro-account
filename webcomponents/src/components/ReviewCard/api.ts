// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { ReviewCard } from './scaffold';

export const ReviewCardTag = "review-card" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const ReviewCardParts = [
  "rating",
  "star",
  "reviewBody",
  "textHeading",
  "text",
  "avatarBlock",
] as const;

export type ReviewCardPart = (typeof ReviewCardParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "review-card": ReviewCard;
  }
}
