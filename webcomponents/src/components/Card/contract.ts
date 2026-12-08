// Generated. Do not edit — regenerate with `specs webcomponents`.

export type CardAssetType =
  | 'icon'
  | 'image';
export type CardVariant =
  | 'stroke'
  | 'default';
export type CardDirection =
  | 'horizontal'
  | 'vertical';

export interface CardProps {
  assetType?: CardAssetType;
  variant?: CardVariant;
  direction?: CardDirection;
  button?: boolean;
  heading?: string | null;
  body?: string | null;
  icon?: string | null;
}

export const CardDefaults = {
  assetType: "icon",
  variant: "stroke",
  direction: "horizontal",
  button: true,
} satisfies CardProps;
