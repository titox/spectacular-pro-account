// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { ButtonGroup } from './scaffold';

export const ButtonGroupTag = "button-group" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const ButtonGroupParts = [
  "button",
] as const;

export type ButtonGroupPart = (typeof ButtonGroupParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "button-group": ButtonGroup;
  }
}
