// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { PanelImageContentReverse } from './scaffold';

export const PanelImageContentReverseTag = "panel-image-content-reverse" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const PanelImageContentReverseParts = [
  "textContentFlow",
  "image",
] as const;

export type PanelImageContentReversePart = (typeof PanelImageContentReverseParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "panel-image-content-reverse": PanelImageContentReverse;
  }
}
