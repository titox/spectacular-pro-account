// Generated. Do not edit — regenerate with `specs react`.
import * as React from 'react';
import './styles.css';
import { FooterDefaults, type FooterProps } from './contract';
import { definedProps, restProps } from '../../_runtime';

export interface FooterScaffoldProps
  extends FooterProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof FooterProps | "className" | "style" | "title" | "slot"> {
  title?: React.ReactNode;
  slot?: React.ReactNode;
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const FooterOwned = [
  "platform",
  "slot",
  "title",
  "className",
  "style",
] as const;

export function Footer(props: FooterScaffoldProps) {
  const p = { ...FooterDefaults, ...definedProps(props) } as FooterScaffoldProps;
  const rest = restProps(props, FooterOwned);
  return (
    <div
      className={['footer', p.className].filter(Boolean).join(' ')}
      data-element="root"
      data-platform={p.platform}
      {...rest}
      style={p.style}
    >
      <div className="footer__title" data-element="title">
        {p.title}
      </div>
      {p.platform === "mobile" && (
        <div className="footer__links" data-element="links">
          <div className="footer__slot" data-element="slot">
            {p.slot}
          </div>
        </div>
      )}
      {!(p.platform === "mobile") && (
        <div className="footer__slot" data-element="slot">
          {p.slot}
        </div>
      )}
    </div>
  );
}
