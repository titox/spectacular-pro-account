// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { TextContentHeading } from './scaffold';

export const TextContentHeadingTag = "text-content-heading" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const TextContentHeadingParts = [
  "heading",
  "subheading",
] as const;

export type TextContentHeadingPart = (typeof TextContentHeadingParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "text-content-heading": TextContentHeading;
  }
}
