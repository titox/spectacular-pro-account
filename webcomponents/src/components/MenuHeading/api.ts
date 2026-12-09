// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { MenuHeading } from './scaffold';

export const MenuHeadingTag = "menu-heading" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const MenuHeadingParts = [
  "textStrong",
] as const;

export type MenuHeadingPart = (typeof MenuHeadingParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "menu-heading": MenuHeading;
  }
}
