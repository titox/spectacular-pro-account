// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { SelectField } from './scaffold';

export const SelectFieldTag = "select-field" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const SelectFieldParts = [
  "label",
  "description",
  "select",
  "value",
  "chevronDown",
  "options",
  "helloWorld",
  "textOption2",
  "textOption3",
  "textOption4",
  "textOption5",
  "error",
] as const;

export type SelectFieldPart = (typeof SelectFieldParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "select-field": SelectField;
  }
}
