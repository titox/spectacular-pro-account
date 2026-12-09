// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { SliderField } from './scaffold';

export const SliderFieldTag = "slider-field" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const SliderFieldParts = [
  "label",
  "sliderOutput",
  "prefix",
  "value",
  "slider",
  "block",
  "knobStart",
  "knobEnd",
  "description",
] as const;

export type SliderFieldPart = (typeof SliderFieldParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "slider-field": SliderField;
  }
}
