// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { HeroForm } from './scaffold';

export const HeroFormTag = "hero-form" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const HeroFormParts = [
  "textContentTitle",
  "formContact",
] as const;

export type HeroFormPart = (typeof HeroFormParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "hero-form": HeroForm;
  }
}
