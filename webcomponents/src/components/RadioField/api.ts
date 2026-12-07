// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { RadioField } from './scaffold';

export const RadioFieldTag = "radio-field" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const RadioFieldParts = [
  "checkboxAndLabel",
  "radio",
  "selected",
  "label",
  "descriptionRow",
  "space",
  "description",
  "errorRow",
  "error",
] as const;

export type RadioFieldPart = (typeof RadioFieldParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "radio-field": RadioField;
  }
}
