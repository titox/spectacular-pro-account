// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { PanelImage } from './scaffold';

export const PanelImageTag = "panel-image" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const PanelImageParts = [
  "image",
] as const;

export type PanelImagePart = (typeof PanelImageParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "panel-image": PanelImage;
  }
}
