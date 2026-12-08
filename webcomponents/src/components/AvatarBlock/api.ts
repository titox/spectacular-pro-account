// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { AvatarBlock } from './scaffold';

export const AvatarBlockTag = "avatar-block" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const AvatarBlockParts = [
  "avatar",
  "info",
  "title",
  "description",
] as const;

export type AvatarBlockPart = (typeof AvatarBlockParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "avatar-block": AvatarBlock;
  }
}
