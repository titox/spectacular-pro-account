// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { ButtonDanger } from './scaffold';

export const ButtonDangerTag = "button-danger" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const ButtonDangerParts = [
  "container",
  "button",
] as const;

export type ButtonDangerPart = (typeof ButtonDangerParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "button-danger": ButtonDanger;
  }
}
