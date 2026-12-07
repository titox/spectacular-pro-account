// Generated. Do not edit — regenerate with `specs react`.
import * as React from 'react';
import './styles.css';
import { type DialogCookiesDesktopProps } from './contract';
import { definedProps, restProps } from '../../_runtime';
import { PageProductResults } from '../../components/PageProductResults/scaffold';
import { Dialog } from '../../components/Dialog/scaffold';

export interface DialogCookiesDesktopScaffoldProps
  extends DialogCookiesDesktopProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof DialogCookiesDesktopProps | "className" | "style"> {
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const DialogCookiesDesktopOwned = [
  "className",
  "style",
] as const;

export function DialogCookiesDesktop(props: DialogCookiesDesktopScaffoldProps) {
  const p = definedProps(props) as DialogCookiesDesktopScaffoldProps;
  const rest = restProps(props, DialogCookiesDesktopOwned);
  return (
    <div
      className={['dialog-cookies-desktop', p.className].filter(Boolean).join(' ')}
      data-element="root"
      {...rest}
      style={p.style}
    >
      <PageProductResults className="dialog-cookies-desktop__page-product-results" data-element="pageProductResults" {...{ platform: "desktop" }} />
      <Dialog className="dialog-cookies-desktop__dialog" data-element="dialog" />
    </div>
  );
}
