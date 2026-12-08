// Generated. Do not edit — regenerate with `specs webcomponents`.

export type PricingCardDevice =
  | 'desktop'
  | 'mobile';
export type PricingCardVariant =
  | 'stroke'
  | 'brand';

export interface PricingCardProps {
  device?: PricingCardDevice;
  variant?: PricingCardVariant;
}

export const PricingCardDefaults = {
  device: "desktop",
  variant: "stroke",
} satisfies PricingCardProps;
