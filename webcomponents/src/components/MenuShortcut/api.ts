// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { MenuShortcut } from './scaffold';

export const MenuShortcutTag = "menu-shortcut" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const MenuShortcutParts = [
  "a",
] as const;

export type MenuShortcutPart = (typeof MenuShortcutParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "menu-shortcut": MenuShortcut;
  }
}
