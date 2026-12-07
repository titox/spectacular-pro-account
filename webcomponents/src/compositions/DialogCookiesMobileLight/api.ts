// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { DialogCookiesMobileLight } from './scaffold';

export const DialogCookiesMobileLightTag = "dialog-cookies-mobile-light" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const DialogCookiesMobileLightParts = [
  "pageProductResults",
  "dialog",
] as const;

export type DialogCookiesMobileLightPart = (typeof DialogCookiesMobileLightParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "dialog-cookies-mobile-light": DialogCookiesMobileLight;
  }
}
