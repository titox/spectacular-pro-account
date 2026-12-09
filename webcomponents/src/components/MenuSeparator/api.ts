// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { MenuSeparator } from './scaffold';

export const MenuSeparatorTag = "menu-separator" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const MenuSeparatorParts = [
  "rule",
] as const;

export type MenuSeparatorPart = (typeof MenuSeparatorParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "menu-separator": MenuSeparator;
  }
}
