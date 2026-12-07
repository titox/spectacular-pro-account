// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { DialogBody } from './scaffold';

export const DialogBodyTag = "dialog-body" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const DialogBodyParts = [
  "slot",
  "iconButton",
  "layer",
] as const;

export type DialogBodyPart = (typeof DialogBodyParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "dialog-body": DialogBody;
  }
}
