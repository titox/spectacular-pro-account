// Generated. Do not edit — regenerate with `specs react`.
import * as React from 'react';
import './styles.css';
import { type DialogUpgradeMobileOverrideProps } from './contract';
import { definedProps, restProps } from '../../_runtime';
import { HeroForm } from '../../components/HeroForm/scaffold';
import { Dialog } from '../../components/Dialog/scaffold';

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
      data-element="root"
      {...rest}
      style={p.style}
    >
      <HeroForm className="dialog-upgrade-mobile-override__hero-form" data-element="heroForm" {...{ platform: "desktop" }} />
      <Dialog className="dialog-upgrade-mobile-override__dialog" data-element="dialog" />
    </div>
  );
}
