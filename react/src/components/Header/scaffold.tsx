// Generated. Do not edit — regenerate with `specs react`.
import * as React from 'react';
import './styles.css';
import { HeaderDefaults, type HeaderProps } from './contract';
import { definedProps, restProps, glyphUrl } from '../../_runtime';
import { IconButton } from '../IconButton/scaffold';
import { NavigationPillList } from '../NavigationPillList/scaffold';
import { HeaderAuth } from '../HeaderAuth/scaffold';

export interface HeaderScaffoldProps
  extends HeaderProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof HeaderProps | "className" | "style"> {
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const HeaderOwned = [
  "platform",
  "state",
  "className",
  "style",
] as const;

export function Header(props: HeaderScaffoldProps) {
  const p = { ...HeaderDefaults, ...definedProps(props) } as HeaderScaffoldProps;
  const rest = restProps(props, HeaderOwned);
  return (
    <div
      className={['header', p.className].filter(Boolean).join(' ')}
      data-element="root"
      data-platform={p.platform}
      {...rest}
      style={p.style}
    >
      <div className="header__block" data-element="block">
        {p.platform === "mobile" && (
          <div className="header__figma" data-element="figma">
            <span className="header__icon" data-element="icon" style={{ ['--glyph' as string]: glyphUrl("icon") } as React.CSSProperties} aria-hidden="true" />
          </div>
        )}
        {!(p.platform === "mobile") && (
          <IconButton className="header__icon-button" data-element="iconButton" {...{ icon: "x16", variant: "neutral", state: "default", size: "medium" }} />
        )}
        <IconButton className="header__icon-button" data-element="iconButton" {...{ icon: "x16", variant: "neutral", state: "default", size: "medium" }} {...(p.platform === "mobile" ? { icon: "menu", variant: "subtle", size: "small" } : {})} {...(p.platform === "mobile" && p.state === "open" ? { icon: "x", size: "medium" } : {})} />
        {!(p.platform === "mobile") && (
          <div className="header__figma" data-element="figma">
            <span className="header__icon" data-element="icon" style={{ ['--glyph' as string]: glyphUrl("icon") } as React.CSSProperties} aria-hidden="true" />
          </div>
        )}
      </div>
      <NavigationPillList className="header__navigation-pill-list" data-element="navigationPillList" {...{ link5: true, link3: true, link2: true, link6: true, link4: true, link1: true, link7: true, direction: "row" }} {...(p.platform === "mobile" && p.state === "open" ? { direction: "column" } : {})} />
      {p.platform === "mobile" && (
        <IconButton className="header__icon-button" data-element="iconButton" {...{ icon: "x16", variant: "neutral", state: "default", size: "medium" }} {...{ icon: "menu", variant: "subtle", size: "small" }} {...(p.state === "open" ? { icon: "x", size: "medium" } : {})} />
      )}
      {p.platform === "mobile" && (
        <span className="header__menu" data-element="menu" style={{ ['--glyph' as string]: glyphUrl("menu") } as React.CSSProperties} aria-hidden="true" />
      )}
      <HeaderAuth className="header__header-auth" data-element="headerAuth" {...{ state: "logged out" }} />
    </div>
  );
}
