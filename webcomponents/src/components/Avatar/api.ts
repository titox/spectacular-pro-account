// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { Avatar } from './scaffold';

export const AvatarTag = "avatar" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const AvatarParts = [
  "shape",
  "initials",
] as const;

export type AvatarPart = (typeof AvatarParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "avatar": Avatar;
  }
}
