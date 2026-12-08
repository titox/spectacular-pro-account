// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { CardSlot } from './scaffold';

export const CardSlotTag = "card-slot" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const CardSlotParts = [
  "slot",
] as const;

export type CardSlotPart = (typeof CardSlotParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "card-slot": CardSlot;
  }
}
