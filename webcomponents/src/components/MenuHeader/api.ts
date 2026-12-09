// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { MenuHeader } from './scaffold';

export const MenuHeaderTag = "menu-header" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const MenuHeaderParts = [
  "textSmall",
  "textStrong",
] as const;

export type MenuHeaderPart = (typeof MenuHeaderParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "menu-header": MenuHeader;
  }
}
