// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { TextareaField } from './scaffold';

export const TextareaFieldTag = "textarea-field" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const TextareaFieldParts = [
  "label",
  "description",
  "textarea",
  "value",
  "drag",
  "hint",
] as const;

export type TextareaFieldPart = (typeof TextareaFieldParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "textarea-field": TextareaField;
  }
}
