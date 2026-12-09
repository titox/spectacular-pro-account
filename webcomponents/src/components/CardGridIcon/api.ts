// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { CardGridIcon } from './scaffold';

export const CardGridIconTag = "card-grid-icon" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const CardGridIconParts = [
  "textContentHeading",
  "cards",
] as const;

export type CardGridIconPart = (typeof CardGridIconParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "card-grid-icon": CardGridIcon;
  }
}
