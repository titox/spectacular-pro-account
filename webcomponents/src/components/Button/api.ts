// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { Button } from './scaffold';

export const ButtonTag = "button" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const ButtonParts = [
  "container",
  "button",
] as const;

export type ButtonPart = (typeof ButtonParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "button": Button;
  }
}
