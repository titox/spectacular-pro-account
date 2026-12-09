// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { PanelImageDouble } from './scaffold';

export const PanelImageDoubleTag = "panel-image-double" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const PanelImageDoubleParts = [
  "image",
] as const;

export type PanelImageDoublePart = (typeof PanelImageDoubleParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "panel-image-double": PanelImageDouble;
  }
}
