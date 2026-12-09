// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { FormNewsletter } from './scaffold';

export const FormNewsletterTag = "form-newsletter" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const FormNewsletterParts = [
  "inputField",
  "button",
] as const;

export type FormNewsletterPart = (typeof FormNewsletterParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "form-newsletter": FormNewsletter;
  }
}
