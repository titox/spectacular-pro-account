// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { Card } from './scaffold';

export const CardTag = "card" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const CardParts = [
  "info",
  "body2",
  "image",
] as const;

export type CardPart = (typeof CardParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "card": Card;
  }
}
