// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { Tag } from './scaffold';

export const TagTag = "tag" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const TagParts = [
  "tag",
  "container",
] as const;

export type TagPart = (typeof TagParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "tag": Tag;
  }
}
