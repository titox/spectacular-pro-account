// Override of the generated scaffold: card fidelity fixes (see overrides.css).
import * as React from 'react';
import './styles.css';
import './overrides.css';
import { AvatarDefaults, type AvatarProps } from './contract';
import { definedProps, restProps } from '../../_runtime';

export interface AvatarScaffoldProps
  extends AvatarProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof AvatarProps | "className" | "style"> {
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const AvatarOwned = [
  "type",
  "size",
  "shape",
  "initials",
  "className",
  "style",
] as const;

export function Avatar(props: AvatarScaffoldProps) {
  const p = { ...AvatarDefaults, ...definedProps(props) } as AvatarScaffoldProps;
  const rest = restProps(props, AvatarOwned);
  return (
    <div
      className={['avatar', p.className].filter(Boolean).join(' ')}
      data-element="root"
      data-shape={p.shape}
      data-size={p.size}
      data-type={p.type}
      {...rest}
      style={p.style}
    >
      {p.type === "initial" && (
        <span className="avatar__initials" data-element="initials">
          {p.initials}
        </span>
      )}
      <div className="avatar__shape" data-element="shape">
      </div>
    </div>
  );
}
