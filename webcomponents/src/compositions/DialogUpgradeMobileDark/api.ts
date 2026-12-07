// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { DialogUpgradeMobileDark } from './scaffold';

export const DialogUpgradeMobileDarkTag = "dialog-upgrade-mobile-dark" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const DialogUpgradeMobileDarkParts = [
  "heroForm",
  "dialog",
] as const;

export type DialogUpgradeMobileDarkPart = (typeof DialogUpgradeMobileDarkParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "dialog-upgrade-mobile-dark": DialogUpgradeMobileDark;
  }
}
