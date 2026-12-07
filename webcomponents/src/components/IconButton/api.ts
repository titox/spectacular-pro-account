// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { IconButton } from './scaffold';

export const IconButtonTag = "icon-button" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const IconButtonParts = [
  "container",
] as const;

export type IconButtonPart = (typeof IconButtonParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "icon-button": IconButton;
  }
}
