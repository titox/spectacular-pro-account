// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { StatsCard } from './scaffold';

export const StatsCardTag = "stats-card" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const StatsCardParts = [
  "clock",
  "reviewBody",
  "textHeading",
  "text",
] as const;

export type StatsCardPart = (typeof StatsCardParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "stats-card": StatsCard;
  }
}
