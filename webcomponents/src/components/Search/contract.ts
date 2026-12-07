// Generated. Do not edit — regenerate with `specs webcomponents`.

export type SearchState =
  | 'default'
  | 'disabled'
  | 'hover'
  | 'focus';
export type SearchValueType =
  | 'filled'
  | 'placeholder';

export interface SearchProps {
  state?: SearchState;
  valueType?: SearchValueType;
  value?: string | null;
  /** Fires on click, Enter and Space. */
  onClick?: (e: MouseEvent) => void;
  type?: 'button' | 'submit' | 'reset';
}

export const SearchDefaults = {
  state: "default",
  valueType: "placeholder",
} satisfies SearchProps;
