// Generated. Do not edit — regenerate with `specs webcomponents`.

export type PaginationPageState =
  | 'default'
  | 'hover'
  | 'current'
  | 'current hover';

export interface PaginationPageProps {
  state?: PaginationPageState;
  number?: string | null;
}

export const PaginationPageDefaults = {
  state: "default",
} satisfies PaginationPageProps;
