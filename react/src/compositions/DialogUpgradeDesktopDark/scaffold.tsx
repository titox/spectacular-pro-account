// Generated. Do not edit — regenerate with `specs react`.
import * as React from 'react';
import './styles.css';
import { type DialogUpgradeDesktopDarkProps } from './contract';
import { definedProps, restProps } from '../../_runtime';
import { PageProductResults } from '../../components/PageProductResults/scaffold';
import { Dialog } from '../../components/Dialog/scaffold';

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
      data-element="root"
      {...rest}
      style={p.style}
    >
      <PageProductResults className="dialog-upgrade-desktop-dark__page-product-results" data-element="pageProductResults" {...{ platform: "desktop" }} />
      <Dialog className="dialog-upgrade-desktop-dark__dialog" data-element="dialog" />
    </div>
  );
}
