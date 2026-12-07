// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { DialogCookiesMobileDark } from './scaffold';

export const DialogCookiesMobileDarkTag = "dialog-cookies-mobile-dark" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const DialogCookiesMobileDarkParts = [
  "pageProductResults",
  "dialog",
] as const;

export type DialogCookiesMobileDarkPart = (typeof DialogCookiesMobileDarkParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "dialog-cookies-mobile-dark": DialogCookiesMobileDark;
  }
}
