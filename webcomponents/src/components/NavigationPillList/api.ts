// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { NavigationPillList } from './scaffold';

export const NavigationPillListTag = "navigation-pill-list" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const NavigationPillListParts = [
  "slot",
  "slot2",
] as const;

export type NavigationPillListPart = (typeof NavigationPillListParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "navigation-pill-list": NavigationPillList;
  }
}
