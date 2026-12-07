// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { DateInputField } from './scaffold';

export const DateInputFieldTag = "date-input-field" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const DateInputFieldParts = [
  "label",
  "description",
  "inputs",
  "input",
  "dD",
  "mM",
  "yYYY",
  "error",
] as const;

export type DateInputFieldPart = (typeof DateInputFieldParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "date-input-field": DateInputField;
  }
}
