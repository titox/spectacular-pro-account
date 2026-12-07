// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { DialogUpgradeDesktopLight } from './scaffold';

export const DialogUpgradeDesktopLightTag = "dialog-upgrade-desktop-light" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const DialogUpgradeDesktopLightParts = [
  "pageProductResults",
  "dialog",
] as const;

export type DialogUpgradeDesktopLightPart = (typeof DialogUpgradeDesktopLightParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "dialog-upgrade-desktop-light": DialogUpgradeDesktopLight;
  }
}
