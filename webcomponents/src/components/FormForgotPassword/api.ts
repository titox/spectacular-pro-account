// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { FormForgotPassword } from './scaffold';

export const FormForgotPasswordTag = "form-forgot-password" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const FormForgotPasswordParts = [
  "inputField",
  "buttonGroup",
] as const;

export type FormForgotPasswordPart = (typeof FormForgotPasswordParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "form-forgot-password": FormForgotPassword;
  }
}
