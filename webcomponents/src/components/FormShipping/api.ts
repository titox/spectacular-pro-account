// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { FormShipping } from './scaffold';

export const FormShippingTag = "form-shipping" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const FormShippingParts = [
  "legend",
  "shippingInformation",
  "text",
  "inputField",
  "selectField",
  "textareaField",
  "checkboxField",
  "buttonGroup",
] as const;

export type FormShippingPart = (typeof FormShippingParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "form-shipping": FormShipping;
  }
}
