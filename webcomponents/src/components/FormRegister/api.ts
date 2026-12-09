// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { FormRegister } from './scaffold';

export const FormRegisterTag = "form-register" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const FormRegisterParts = [
  "inputField",
  "checkboxField",
  "buttonGroup",
] as const;

export type FormRegisterPart = (typeof FormRegisterParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "form-register": FormRegister;
  }
}
