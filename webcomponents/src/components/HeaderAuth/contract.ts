// Generated. Do not edit — regenerate with `specs webcomponents`.

export type HeaderAuthState =
  | 'logged in'
  | 'logged out'
  | 'logged in - hover';

export interface HeaderAuthProps {
  state?: HeaderAuthState;
}

export const HeaderAuthDefaults = {
  state: "logged out",
} satisfies HeaderAuthProps;
