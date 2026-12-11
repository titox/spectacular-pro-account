// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { CalendarButton } from './scaffold';

export const CalendarButtonTag = "calendar-button" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const CalendarButtonParts = [
  "dayPicker",
] as const;

export type CalendarButtonPart = (typeof CalendarButtonParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "calendar-button": CalendarButton;
  }
}
