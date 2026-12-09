// Generated. Do not edit — regenerate with `specs webcomponents`.

export type TabState =
  | 'default'
  | 'hover';
export type TabActive =
  | 'off'
  | 'on';

export interface TabProps {
  state?: TabState;
  active?: TabActive;
  label?: string | null;
}

export const TabDefaults = {
  state: "default",
  active: "off",
} satisfies TabProps;
