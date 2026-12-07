// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { CheckboxField } from './scaffold';

export const CheckboxFieldTag = "checkbox-field" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const CheckboxFieldParts = [
  "checkboxAndLabel",
  "checkbox",
  "check",
  "label",
  "descriptionRow",
  "space",
  "description",
  "errorRow",
  "error",
  "minus",
] as const;

export type CheckboxFieldPart = (typeof CheckboxFieldParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "checkbox-field": CheckboxField;
  }
}
