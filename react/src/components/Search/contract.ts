// Generated. Do not edit — regenerate with `specs react`.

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
  onClick?: (e: React.MouseEvent) => void;
  type?: 'button' | 'submit' | 'reset';
}

export const SearchDefaults = {
  state: "default",
  valueType: "placeholder",
} satisfies SearchProps;
