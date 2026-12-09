// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { Header } from './scaffold';

export const HeaderTag = "header" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const HeaderParts = [
  "block",
  "iconButton",
  "figma",
  "icon",
  "navigationPillList",
  "headerAuth",
  "menu",
] as const;

export type HeaderPart = (typeof HeaderParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "header": Header;
  }
}
