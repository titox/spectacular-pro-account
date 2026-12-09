// Generated. Do not edit — regenerate with `specs webcomponents`.
//
// The custom-element surface: tag, parts, events, and the element-tag map.
// Props and defaults are in the shared contract, which both targets read.

import type { Notification } from './scaffold';

export const NotificationTag = "notification" as const;

/** Shadow-root elements a consumer may target with `::part()`. */
export const NotificationParts = [
  "title2",
] as const;

export type NotificationPart = (typeof NotificationParts)[number];

declare global {
  interface HTMLElementTagNameMap {
    "notification": Notification;
  }
}
