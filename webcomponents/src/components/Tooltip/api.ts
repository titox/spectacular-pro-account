// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { Tooltip } from './scaffold';

export const TooltipTag = "tooltip" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const TooltipParts = [
  "beak",
  "beakStroke",
  "slot",
] as const;

export type TooltipPart = (typeof TooltipParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "tooltip": Tooltip;
  }
}
