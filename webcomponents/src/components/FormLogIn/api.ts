// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { FormLogIn } from './scaffold';

export const FormLogInTag = "form-log-in" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const FormLogInParts = [
  "inputField",
  "buttonGroup",
  "textLink",
] as const;

export type FormLogInPart = (typeof FormLogInParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "form-log-in": FormLogIn;
  }
}
