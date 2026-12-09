// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { Accordion } from './scaffold';

export const AccordionTag = "accordion" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const AccordionParts = [
  "accordionItem",
  "items",
] as const;

export type AccordionPart = (typeof AccordionParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "accordion": Accordion;
  }
}
