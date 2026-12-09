// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { HeroNewsletter } from './scaffold';

export const HeroNewsletterTag = "hero-newsletter" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const HeroNewsletterParts = [
  "textContentTitle",
  "formNewsletter",
] as const;

export type HeroNewsletterPart = (typeof HeroNewsletterParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "hero-newsletter": HeroNewsletter;
  }
}
