// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { SwitchField } from './scaffold';

export const SwitchFieldTag = "switch-field" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const SwitchFieldParts = [
  "checkboxAndLabel",
  "label",
  "switch",
  "knob",
  "description",
] as const;

export type SwitchFieldPart = (typeof SwitchFieldParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "switch-field": SwitchField;
  }
}
