// Generated. Do not edit — regenerate with `specs webcomponents`.

export type NotificationVariant =
  | 'message'
  | 'alert';

export interface NotificationProps {
  variant?: NotificationVariant;
  dismissible?: boolean;
  icon?: string | null;
  hasIcon?: boolean;
  hasButton?: boolean;
  title?: string | null;
  body?: string | null;
}

export const NotificationDefaults = {
  variant: "message",
  dismissible: true,
  hasIcon: true,
  hasButton: true,
} satisfies NotificationProps;
