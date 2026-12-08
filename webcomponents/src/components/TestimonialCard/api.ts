// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { TestimonialCard } from './scaffold';

export const TestimonialCardTag = "testimonial-card" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const TestimonialCardParts = [
  "textHeading",
  "avatarBlock",
] as const;

export type TestimonialCardPart = (typeof TestimonialCardParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "testimonial-card": TestimonialCard;
  }
}
