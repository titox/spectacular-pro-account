// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { CalendarYearField } from './scaffold';

export const CalendarYearFieldTag = "calendar-year-field" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const CalendarYearFieldParts = [
  "2014",
  "2015",
  "2016",
  "2017",
  "2018",
  "2019",
  "2020",
  "2021",
  "2022",
  "2023",
  "2024",
  "2025",
  "label",
  "select",
  "chevronDown",
  "options",
] as const;

export type CalendarYearFieldPart = (typeof CalendarYearFieldParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "calendar-year-field": CalendarYearField;
  }
}
