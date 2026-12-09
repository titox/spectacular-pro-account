// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { RadioGroup } from './scaffold';

export const RadioGroupTag = "radio-group" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const RadioGroupParts = [
  "radioField",
] as const;

export type RadioGroupPart = (typeof RadioGroupParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "radio-group": RadioGroup;
  }
}
