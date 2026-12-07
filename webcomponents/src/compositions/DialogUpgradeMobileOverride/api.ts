// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { DialogUpgradeMobileOverride } from './scaffold';

export const DialogUpgradeMobileOverrideTag = "dialog-upgrade-mobile-override" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const DialogUpgradeMobileOverrideParts = [
  "heroForm",
  "dialog",
] as const;

export type DialogUpgradeMobileOverridePart = (typeof DialogUpgradeMobileOverrideParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "dialog-upgrade-mobile-override": DialogUpgradeMobileOverride;
  }
}
