// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { HeroSlot } from './scaffold';

export const HeroSlotTag = "hero-slot" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const HeroSlotParts = [
  "slot",
] as const;

export type HeroSlotPart = (typeof HeroSlotParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "hero-slot": HeroSlot;
  }
}
