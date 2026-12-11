// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { CalendarMonthField } from './scaffold';

export const CalendarMonthFieldTag = "calendar-month-field" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const CalendarMonthFieldParts = [
  "label",
  "select",
  "september",
  "chevronDown",
  "options",
  "january",
  "february",
  "march",
  "april",
  "may",
  "june",
  "july",
  "august",
  "october",
  "november",
  "december",
] as const;

export type CalendarMonthFieldPart = (typeof CalendarMonthFieldParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "calendar-month-field": CalendarMonthField;
  }
}
