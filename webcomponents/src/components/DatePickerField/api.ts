// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { DatePickerField } from './scaffold';

export const DatePickerFieldTag = "date-picker-field" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const DatePickerFieldParts = [
  "label",
  "description",
  "input",
  "textbox",
  "value",
  "calendar",
  "error",
] as const;

export type DatePickerFieldPart = (typeof DatePickerFieldParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "date-picker-field": DatePickerField;
  }
}
