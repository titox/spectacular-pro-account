// Generated. Do not edit — regenerate with `specs react`.

export type CalendarButtonState =
  | 'default'
  | 'hover'
  | 'active'
  | 'disabled'
  | 'range'
  | 'range disabled'
  | 'hidden';

export interface CalendarButtonProps {
  state?: CalendarButtonState;
  number?: string | null;
}

export const CalendarButtonDefaults = {
  state: "default",
} satisfies CalendarButtonProps;
