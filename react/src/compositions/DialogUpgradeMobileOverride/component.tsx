// Hand-written entry point: emit uses this file in place of scaffold.tsx.
// Passes the dialog text and button labels that the emit drops (slot content).
import * as React from 'react';
import './styles.css';
import { type DialogUpgradeMobileOverrideProps } from './contract';
import { definedProps, restProps } from '../../_runtime';
import { HeroForm } from '../../components/HeroForm/scaffold';
import { Dialog } from '../../components/Dialog/component';
import { ButtonGroup } from '../../components/ButtonGroup/component';

export interface DialogUpgradeMobileOverrideScaffoldProps
  extends DialogUpgradeMobileOverrideProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof DialogUpgradeMobileOverrideProps | "className" | "style"> {
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const DialogUpgradeMobileOverrideOwned = [
  "className",
  "style",
] as const;

export function DialogUpgradeMobileOverride(props: DialogUpgradeMobileOverrideScaffoldProps) {
  const p = definedProps(props) as DialogUpgradeMobileOverrideScaffoldProps;
  const rest = restProps(props, DialogUpgradeMobileOverrideOwned);
  return (
    <div
      className={['dialog-upgrade-mobile-override', p.className].filter(Boolean).join(' ')}
      data-element="root" data-theme-responsive="mobile"
      {...rest}
      style={p.style}
    >
      <HeroForm className="dialog-upgrade-mobile-override__hero-form" data-element="heroForm" {...{ platform: "desktop" }} />
      <Dialog className="dialog-upgrade-mobile-override__dialog" data-element="dialog" bodyProps={{ ...{"type":"card","heading":"Would you like to upgrade?","body":"We just released version 3.0 of the Simple Design System, would you like to update?\n\nIf you’d prefer to wait, automatic updates are scheduled for 23:00 on the last Wednesday of every month."}, actions: <ButtonGroup align="stack" startVariant="neutral" startLabel="View planned updates" endLabel="Update to version 3.0" style={{ width: '100%' }} /> }} />
    </div>
  );
}
