// Generated. Do not edit — regenerate with `specs webcomponents`.

export type ButtonGroupAlign =
  | 'justify'
  | 'start'
  | 'end'
  | 'center'
  | 'stack';

export interface ButtonGroupProps {
  align?: ButtonGroupAlign;
  buttonStart?: boolean;
  buttonEnd?: boolean;
}

export const ButtonGroupDefaults = {
  align: "justify",
  buttonStart: true,
  buttonEnd: true,
} satisfies ButtonGroupProps;
