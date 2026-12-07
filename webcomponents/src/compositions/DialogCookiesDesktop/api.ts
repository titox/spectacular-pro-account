// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { DialogCookiesDesktop } from './scaffold';

export const DialogCookiesDesktopTag = "dialog-cookies-desktop" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const DialogCookiesDesktopParts = [
  "pageProductResults",
  "dialog",
] as const;

export type DialogCookiesDesktopPart = (typeof DialogCookiesDesktopParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "dialog-cookies-desktop": DialogCookiesDesktop;
  }
}
