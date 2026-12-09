// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { FormSlot } from './scaffold';

export const FormSlotTag = "form-slot" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const FormSlotParts = [
  "slot",
] as const;

export type FormSlotPart = (typeof FormSlotParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "form-slot": FormSlot;
  }
}
