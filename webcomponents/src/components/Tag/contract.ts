// Generated. Do not edit — regenerate with `specs webcomponents`.

export type TagScheme =
  | 'brand'
  | 'neutral'
  | 'positive'
  | 'danger'
  | 'warning';
export type TagState =
  | 'default'
  | 'hover';
export type TagVariant =
  | 'primary'
  | 'secondary';

export interface TagProps {
  scheme?: TagScheme;
  state?: TagState;
  variant?: TagVariant;
  removable?: boolean;
  label?: string | null;
}

export const TagDefaults = {
  scheme: "brand",
  state: "default",
  variant: "primary",
  removable: true,
} satisfies TagProps;
