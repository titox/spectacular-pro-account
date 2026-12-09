// Generated. Do not edit — regenerate with `specs react`.
import * as React from 'react';
import './styles.css';
import { PanelImageDoubleDefaults, type PanelImageDoubleProps } from './contract';
import { definedProps, restProps } from '../../_runtime';

export interface PanelImageDoubleScaffoldProps
  extends PanelImageDoubleProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof PanelImageDoubleProps | "className" | "style"> {
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const PanelImageDoubleOwned = [
  "platform",
  "className",
  "style",
] as const;

export function PanelImageDouble(props: PanelImageDoubleScaffoldProps) {
  const p = { ...PanelImageDoubleDefaults, ...definedProps(props) } as PanelImageDoubleScaffoldProps;
  const rest = restProps(props, PanelImageDoubleOwned);
  return (
    <div
      className={['panel-image-double', p.className].filter(Boolean).join(' ')}
      data-element="root"
      data-platform={p.platform}
      {...rest}
      style={p.style}
    >
      <div className="panel-image-double__image" data-element="image">
      </div>
      <div className="panel-image-double__image" data-element="image">
      </div>
    </div>
  );
}
