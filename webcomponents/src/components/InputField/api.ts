// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { InputField } from './scaffold';

export const InputFieldTag = "input-field" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const InputFieldParts = [
  "label",
  "input",
  "value",
  "description",
  "error",
] as const;

export type InputFieldPart = (typeof InputFieldParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "input-field": InputField;
  }
}
