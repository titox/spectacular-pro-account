// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { Calendar } from './scaffold';

export const CalendarTag = "calendar" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const CalendarParts = [
  "block",
  "iconButton",
  "calendarSelectGroup",
  "table",
  "thead",
  "td",
  "dayPicker",
  "tbody",
  "row",
  "calendarButton",
] as const;

export type CalendarPart = (typeof CalendarParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "calendar": Calendar;
  }
}
