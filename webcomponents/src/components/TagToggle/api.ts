// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { TagToggle } from './scaffold';

export const TagToggleTag = "tag-toggle" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const TagToggleParts = [
  "check",
  "title",
] as const;

export type TagTogglePart = (typeof TagToggleParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "tag-toggle": TagToggle;
  }
}
