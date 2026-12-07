// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { FormContact } from './scaffold';

export const FormContactTag = "form-contact" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const FormContactParts = [
  "inputField",
  "textareaField",
  "buttonGroup",
] as const;

export type FormContactPart = (typeof FormContactParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "form-contact": FormContact;
  }
}
