// Generated. Do not edit — regenerate with `specs react`.
import * as React from 'react';
import './styles.css';
import { type DialogUpgradeDesktopLightProps } from './contract';
import { definedProps, restProps } from '../../_runtime';
import { PageProductResults } from '../../components/PageProductResults/scaffold';
import { Dialog } from '../../components/Dialog/scaffold';

export interface DialogUpgradeDesktopLightScaffoldProps
  extends DialogUpgradeDesktopLightProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof DialogUpgradeDesktopLightProps | "className" | "style"> {
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const DialogUpgradeDesktopLightOwned = [
  "className",
  "style",
] as const;

export function DialogUpgradeDesktopLight(props: DialogUpgradeDesktopLightScaffoldProps) {
  const p = definedProps(props) as DialogUpgradeDesktopLightScaffoldProps;
  const rest = restProps(props, DialogUpgradeDesktopLightOwned);
  return (
    <div
      className={['dialog-upgrade-desktop-light', p.className].filter(Boolean).join(' ')}
      data-element="root"
      {...rest}
      style={p.style}
    >
      <PageProductResults className="dialog-upgrade-desktop-light__page-product-results" data-element="pageProductResults" {...{ platform: "desktop" }} />
      <Dialog className="dialog-upgrade-desktop-light__dialog" data-element="dialog" />
    </div>
  );
}
