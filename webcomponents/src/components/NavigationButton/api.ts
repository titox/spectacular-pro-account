// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { NavigationButton } from './scaffold';

export const NavigationButtonTag = "navigation-button" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const NavigationButtonParts = [
  "star",
  "label",
] as const;

export type NavigationButtonPart = (typeof NavigationButtonParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "navigation-button": NavigationButton;
  }
}
