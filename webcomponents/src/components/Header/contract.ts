// Generated. Do not edit — regenerate with `specs webcomponents`.

export type HeaderPlatform =
  | 'desktop'
  | 'mobile';
export type HeaderState =
  | 'open'
  | 'default';

export interface HeaderProps {
  platform?: HeaderPlatform;
  state?: HeaderState;
}

export const HeaderDefaults = {
  platform: "desktop",
  state: "default",
} satisfies HeaderProps;
