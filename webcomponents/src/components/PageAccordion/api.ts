// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { PageAccordion } from './scaffold';

export const PageAccordionTag = "page-accordion" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const PageAccordionParts = [
  "textContentHeading",
  "accordion",
] as const;

export type PageAccordionPart = (typeof PageAccordionParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "page-accordion": PageAccordion;
  }
}
