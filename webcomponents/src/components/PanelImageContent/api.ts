// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { PanelImageContent } from './scaffold';

export const PanelImageContentTag = "panel-image-content" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const PanelImageContentParts = [
  "image",
  "textContentFlow",
] as const;

export type PanelImageContentPart = (typeof PanelImageContentParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "panel-image-content": PanelImageContent;
  }
}
