// Generated. Do not edit — regenerate with `specs react`.
import * as React from 'react';
import './styles.css';
import { type DialogUpgradeMobileDarkProps } from './contract';
import { definedProps, restProps } from '../../_runtime';
import { HeroForm } from '../../components/HeroForm/scaffold';
import { Dialog } from '../../components/Dialog/scaffold';

export interface DialogUpgradeMobileDarkScaffoldProps
  extends DialogUpgradeMobileDarkProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof DialogUpgradeMobileDarkProps | "className" | "style"> {
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const DialogUpgradeMobileDarkOwned = [
  "className",
  "style",
] as const;

export function DialogUpgradeMobileDark(props: DialogUpgradeMobileDarkScaffoldProps) {
  const p = definedProps(props) as DialogUpgradeMobileDarkScaffoldProps;
  const rest = restProps(props, DialogUpgradeMobileDarkOwned);
  return (
    <div
      className={['dialog-upgrade-mobile-dark', p.className].filter(Boolean).join(' ')}
      data-element="root"
      {...rest}
      style={p.style}
    >
      <HeroForm className="dialog-upgrade-mobile-dark__hero-form" data-element="heroForm" {...{ platform: "desktop" }} />
      <Dialog className="dialog-upgrade-mobile-dark__dialog" data-element="dialog" />
    </div>
  );
}
