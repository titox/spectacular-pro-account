// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { HeroActions } from './scaffold';

export const HeroActionsTag = "hero-actions" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const HeroActionsParts = [
  "textContentTitle",
  "buttonGroup",
] as const;

export type HeroActionsPart = (typeof HeroActionsParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "hero-actions": HeroActions;
  }
}
