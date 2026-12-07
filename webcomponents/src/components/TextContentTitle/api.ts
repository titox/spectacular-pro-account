// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { TextContentTitle } from './scaffold';

export const TextContentTitleTag = "text-content-title" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const TextContentTitleParts = [
  "title",
  "subtitle",
] as const;

export type TextContentTitlePart = (typeof TextContentTitleParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "text-content-title": TextContentTitle;
  }
}
