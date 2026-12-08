// Override of the generated scaffold: card fidelity fixes (see overrides.css).
import * as React from 'react';
import './styles.css';
import './overrides.css';
import { type AvatarBlockProps } from './contract';
import { definedProps, restProps } from '../../_runtime';
import { Avatar } from '../Avatar/component';

export interface AvatarBlockScaffoldProps
  extends AvatarBlockProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof AvatarBlockProps | "className" | "style"> {
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const AvatarBlockOwned = [
  "title",
  "description",
  "className",
  "style",
] as const;

export function AvatarBlock(props: AvatarBlockScaffoldProps) {
  const p = definedProps(props) as AvatarBlockScaffoldProps;
  const rest = restProps(props, AvatarBlockOwned);
  return (
    <div
      className={['avatar-block', p.className].filter(Boolean).join(' ')}
      data-element="root"
      {...rest}
      style={p.style}
    >
      <Avatar className="avatar-block__avatar" data-element="avatar" {...{ initials: "F", type: "image", size: "large", shape: "circle" }} />
      <div className="avatar-block__info" data-element="info">
        <span className="avatar-block__title" data-element="title">
          {p.title}
        </span>
        <span className="avatar-block__description" data-element="description">
          {p.description}
        </span>
      </div>
    </div>
  );
}
