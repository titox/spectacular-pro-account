// Generated. Do not edit — regenerate with `specs react`.
import * as React from 'react';
import './styles.css';
import { type DialogCookiesMobileLightProps } from './contract';
import { definedProps, restProps } from '../../_runtime';
import { PageProductResults } from '../../components/PageProductResults/scaffold';
import { Dialog } from '../../components/Dialog/scaffold';

export interface DialogCookiesMobileLightScaffoldProps
  extends DialogCookiesMobileLightProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof DialogCookiesMobileLightProps | "className" | "style"> {
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const DialogCookiesMobileLightOwned = [
  "className",
  "style",
] as const;

export function DialogCookiesMobileLight(props: DialogCookiesMobileLightScaffoldProps) {
  const p = definedProps(props) as DialogCookiesMobileLightScaffoldProps;
  const rest = restProps(props, DialogCookiesMobileLightOwned);
  return (
    <div
      className={['dialog-cookies-mobile-light', p.className].filter(Boolean).join(' ')}
      data-element="root"
      {...rest}
      style={p.style}
    >
      <PageProductResults className="dialog-cookies-mobile-light__page-product-results" data-element="pageProductResults" {...{ platform: "desktop" }} />
      <Dialog className="dialog-cookies-mobile-light__dialog" data-element="dialog" />
    </div>
  );
}
