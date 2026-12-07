// Generated. Do not edit — regenerate with `specs webcomponents`.

export type DialogBodyType =
  | 'card'
  | 'sheet';

export interface DialogBodyProps {
  type?: DialogBodyType;
  dismissible?: boolean;
  body?: string | null;
  heading?: string | null;
}

export const DialogBodyDefaults = {
  type: "card",
  dismissible: true,
} satisfies DialogBodyProps;
