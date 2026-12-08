// Generated. Do not edit — regenerate with `specs react`.

export type TextPriceSize =
  | 'large'
  | 'small';

export interface TextPriceProps {
  size?: TextPriceSize;
  price?: string | null;
  label?: string | null;
  currency?: string | null;
}

export const TextPriceDefaults = {
  size: "large",
} satisfies TextPriceProps;
