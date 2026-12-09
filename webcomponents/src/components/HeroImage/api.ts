// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { HeroImage } from './scaffold';

export const HeroImageTag = "hero-image" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const HeroImageParts = [
  "textContentTitle",
  "buttonGroup",
] as const;

export type HeroImagePart = (typeof HeroImageParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "hero-image": HeroImage;
  }
}
