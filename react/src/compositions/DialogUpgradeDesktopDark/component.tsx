// Hand-written entry point: emit uses this file in place of scaffold.tsx.
// Passes the dialog text and button labels that the emit drops (slot content).
import * as React from 'react';
import './styles.css';
import { type DialogUpgradeDesktopDarkProps } from './contract';
import { definedProps, restProps } from '../../_runtime';
import { PageProductResults } from '../../components/PageProductResults/scaffold';
import { Dialog } from '../../components/Dialog/component';
import { ButtonGroup } from '../../components/ButtonGroup/component';

export interface DialogUpgradeDesktopDarkScaffoldProps
  extends DialogUpgradeDesktopDarkProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof DialogUpgradeDesktopDarkProps | "className" | "style"> {
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const DialogUpgradeDesktopDarkOwned = [
  "className",
  "style",
] as const;

export function DialogUpgradeDesktopDark(props: DialogUpgradeDesktopDarkScaffoldProps) {
  const p = definedProps(props) as DialogUpgradeDesktopDarkScaffoldProps;
  const rest = restProps(props, DialogUpgradeDesktopDarkOwned);
  return (
    <div
      className={['dialog-upgrade-desktop-dark', p.className].filter(Boolean).join(' ')}
      data-element="root" data-theme-responsive="tablet" data-theme-color="sds-dark"
      {...rest}
      style={p.style}
    >
      <PageProductResults className="dialog-upgrade-desktop-dark__page-product-results" data-element="pageProductResults" {...{ platform: "desktop" }} />
      <Dialog className="dialog-upgrade-desktop-dark__dialog" data-element="dialog" bodyProps={{ ...{"type":"card","heading":"Would you like to upgrade?","body":"We just released version 3.0 of the Simple Design System, would you like to update?\n\nIf you’d prefer to wait, automatic updates are scheduled for 23:00 on the last Wednesday of every month."}, actions: <ButtonGroup align="end" startVariant="neutral" startLabel="View planned updates" endLabel="Update to version 3.0" style={{ width: '100%' }} /> }} />
    </div>
  );
}
