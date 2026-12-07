// Hand-written entry point: emit uses this file in place of scaffold.tsx.
// Passes the dialog text and button labels that the emit drops (slot content).
import * as React from 'react';
import './styles.css';
import { type DialogCookiesDesktopProps } from './contract';
import { definedProps, restProps } from '../../_runtime';
import { PageProductResults } from '../../components/PageProductResults/scaffold';
import { Dialog } from '../../components/Dialog/component';
import { ButtonGroup } from '../../components/ButtonGroup/component';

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
      data-element="root" data-theme-responsive="tablet"
      {...rest}
      style={p.style}
    >
      <PageProductResults className="dialog-cookies-desktop__page-product-results" data-element="pageProductResults" {...{ platform: "desktop" }} />
      <Dialog style={{ justifyContent: 'flex-end' }} className="dialog-cookies-desktop__dialog" data-element="dialog" bodyProps={{ ...{"type":"sheet","heading":"🍪 We use cookies!","body":"We have a friendly cookie policy on our website. This means that we use cookies to enhance your browsing experience and provide personalized content. \n\nRest assured, your privacy is important to us, and we only use cookies for necessary purposes. Feel free to adjust your cookie settings to suit your preferences."}, actions: <ButtonGroup align="end" startVariant="neutral" startLabel="Reject cookie policy" endLabel="Accept cookie policy" style={{ width: '100%' }} /> }} />
    </div>
  );
}
