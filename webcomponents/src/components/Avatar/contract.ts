// Generated. Do not edit — regenerate with `specs webcomponents`.

export type AvatarType =
  | 'initial'
  | 'image';
export type AvatarSize =
  | 'large'
  | 'small'
  | 'medium';
export type AvatarShape =
  | 'circle'
  | 'square';

export interface AvatarProps {
  type?: AvatarType;
  size?: AvatarSize;
  shape?: AvatarShape;
  initials?: string | null;
}

export const AvatarDefaults = {
  type: "image",
  size: "large",
  shape: "circle",
} satisfies AvatarProps;
