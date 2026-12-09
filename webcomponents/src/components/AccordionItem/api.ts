// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { AccordionItem } from './scaffold';

export const AccordionItemTag = "accordion-item" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const AccordionItemParts = [
  "accordionTitle",
  "title",
  "chevronDown",
  "chevronUp",
  "accordionContent",
  "body",
] as const;

export type AccordionItemPart = (typeof AccordionItemParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "accordion-item": AccordionItem;
  }
}
