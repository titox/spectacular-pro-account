// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { Menu } from './scaffold';

export const MenuTag = "menu" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const MenuParts = [
  "slot",
] as const;

export type MenuPart = (typeof MenuParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "menu": Menu;
  }
}
