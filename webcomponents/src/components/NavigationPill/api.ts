// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { NavigationPill } from './scaffold';

export const NavigationPillTag = "navigation-pill" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const NavigationPillParts = [
  "title",
] as const;

export type NavigationPillPart = (typeof NavigationPillParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "navigation-pill": NavigationPill;
  }
}
