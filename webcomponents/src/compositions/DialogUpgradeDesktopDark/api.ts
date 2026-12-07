// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { DialogUpgradeDesktopDark } from './scaffold';

export const DialogUpgradeDesktopDarkTag = "dialog-upgrade-desktop-dark" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const DialogUpgradeDesktopDarkParts = [
  "pageProductResults",
  "dialog",
] as const;

export type DialogUpgradeDesktopDarkPart = (typeof DialogUpgradeDesktopDarkParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "dialog-upgrade-desktop-dark": DialogUpgradeDesktopDark;
  }
}
