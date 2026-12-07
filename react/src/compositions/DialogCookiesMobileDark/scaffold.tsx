// Generated. Do not edit — regenerate with `specs react`.
import * as React from 'react';
import './styles.css';
import { type DialogCookiesMobileDarkProps } from './contract';
import { definedProps, restProps } from '../../_runtime';
import { PageProductResults } from '../../components/PageProductResults/scaffold';
import { Dialog } from '../../components/Dialog/scaffold';

export interface DialogCookiesMobileDarkScaffoldProps
  extends DialogCookiesMobileDarkProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof DialogCookiesMobileDarkProps | "className" | "style"> {
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const DialogCookiesMobileDarkOwned = [
  "className",
  "style",
] as const;

export function DialogCookiesMobileDark(props: DialogCookiesMobileDarkScaffoldProps) {
  const p = definedProps(props) as DialogCookiesMobileDarkScaffoldProps;
  const rest = restProps(props, DialogCookiesMobileDarkOwned);
  return (
    <div
      className={['dialog-cookies-mobile-dark', p.className].filter(Boolean).join(' ')}
      data-element="root"
      {...rest}
      style={p.style}
    >
      <PageProductResults className="dialog-cookies-mobile-dark__page-product-results" data-element="pageProductResults" {...{ platform: "desktop" }} />
      <Dialog className="dialog-cookies-mobile-dark__dialog" data-element="dialog" />
    </div>
  );
}
