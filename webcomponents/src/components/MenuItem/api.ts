// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { MenuItem } from './scaffold';

export const MenuItemTag = "menu-item" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const MenuItemParts = [
  "star",
  "body",
  "row",
  "label",
  "menuShortcut",
  "description",
] as const;

export type MenuItemPart = (typeof MenuItemParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "menu-item": MenuItem;
  }
}
