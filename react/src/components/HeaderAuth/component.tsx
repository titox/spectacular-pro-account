// Override of the generated scaffold: the emit draws two identical Register buttons in every state;
// Figma shows Sign in and Register when logged out, and only the avatar and chevron when logged in.
import * as React from 'react';
import './styles.css';
import './overrides.css';
import { HeaderAuthDefaults, type HeaderAuthProps } from './contract';
import { definedProps, restProps, glyphUrl } from '../../_runtime';
import { Avatar } from '../Avatar/component';
import { Button } from '../Button/component';

export interface HeaderAuthScaffoldProps
  extends HeaderAuthProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof HeaderAuthProps | "className" | "style"> {
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const HeaderAuthOwned = [
  "state",
  "className",
  "style",
] as const;

export function HeaderAuth(props: HeaderAuthScaffoldProps) {
  const p = { ...HeaderAuthDefaults, ...definedProps(props) } as HeaderAuthScaffoldProps;
  const rest = restProps(props, HeaderAuthOwned);
  return (
    <div
      className={['header-auth', p.className].filter(Boolean).join(' ')}
      data-element="root"
      data-state={p.state}
      {...rest}
      style={p.style}
    >
      {(p.state === "logged in" || p.state === "logged in - hover") && (
        <Avatar className="header-auth__avatar" data-element="avatar" {...{ initials: "F", type: "image", size: "large", shape: "circle" }} />
      )}
      {(p.state === "logged in" || p.state === "logged in - hover") && (
        <span className="header-auth__chevron-down" data-element="chevronDown" style={{ ['--glyph' as string]: glyphUrl("chevron-down") } as React.CSSProperties} aria-hidden="true" />
      )}
      {p.state === "logged out" && (
        <Button className="header-auth__button" data-element="button" {...{ label: "Sign in", variant: "neutral", state: "default", size: "small" }} />
      )}
      {p.state === "logged out" && (
        <Button className="header-auth__button" data-element="button" {...{ label: "Register", variant: "primary", state: "default", size: "small" }} />
      )}
    </div>
  );
}
