// Hand-written entry point: emit uses this file in place of scaffold.tsx.
// Passes the dialog text and button labels that the emit drops (slot content).
import * as React from 'react';
import './styles.css';
import { type DialogCookiesMobileDarkProps } from './contract';
import { definedProps, restProps } from '../../_runtime';
import { PageProductResults } from '../../components/PageProductResults/scaffold';
import { Dialog } from '../../components/Dialog/component';
import { ButtonGroup } from '../../components/ButtonGroup/component';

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
      data-element="root" data-theme-responsive="mobile" data-theme-color="sds-dark"
      {...rest}
      style={p.style}
    >
      <PageProductResults className="dialog-cookies-mobile-dark__page-product-results" data-element="pageProductResults" {...{ platform: "desktop" }} />
      <Dialog style={{ justifyContent: 'flex-end' }} className="dialog-cookies-mobile-dark__dialog" data-element="dialog" bodyProps={{ ...{"type":"sheet","heading":"🍪 We use cookies!","body":"We have a friendly cookie policy on our website. This means that we use cookies to enhance your browsing experience and provide personalized content. \n\nRest assured, your privacy is important to us, and we only use cookies for necessary purposes. Feel free to adjust your cookie settings to suit your preferences."}, actions: <ButtonGroup align="stack" startVariant="neutral" startLabel="Reject cookie policy" endLabel="Accept cookie policy" style={{ width: '100%' }} /> }} />
    </div>
  );
}
