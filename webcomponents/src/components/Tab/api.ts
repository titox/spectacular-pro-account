// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { Tab } from './scaffold';

export const TabTag = "tab" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const TabParts = [
  "label",
] as const;

export type TabPart = (typeof TabParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "tab": Tab;
  }
}
