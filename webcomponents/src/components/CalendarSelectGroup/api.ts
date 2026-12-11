// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { CalendarSelectGroup } from './scaffold';

export const CalendarSelectGroupTag = "calendar-select-group" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const CalendarSelectGroupParts = [
  "calendarMonthField",
  "calendarYearField",
] as const;

export type CalendarSelectGroupPart = (typeof CalendarSelectGroupParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "calendar-select-group": CalendarSelectGroup;
  }
}
