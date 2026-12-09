// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { HeaderAuth } from './scaffold';

export const HeaderAuthTag = "header-auth" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const HeaderAuthParts = [
  "button",
  "avatar",
  "chevronDown",
] as const;

export type HeaderAuthPart = (typeof HeaderAuthParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "header-auth": HeaderAuth;
  }
}
