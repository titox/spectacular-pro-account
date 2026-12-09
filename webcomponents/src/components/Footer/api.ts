// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { Footer } from './scaffold';

export const FooterTag = "footer" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const FooterParts = [
  "title",
  "slot",
  "links",
] as const;

export type FooterPart = (typeof FooterParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "footer": Footer;
  }
}
