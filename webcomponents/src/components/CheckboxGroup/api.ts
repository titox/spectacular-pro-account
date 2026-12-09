// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { CheckboxGroup } from './scaffold';

export const CheckboxGroupTag = "checkbox-group" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const CheckboxGroupParts = [
  "checkboxField",
] as const;

export type CheckboxGroupPart = (typeof CheckboxGroupParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "checkbox-group": CheckboxGroup;
  }
}
