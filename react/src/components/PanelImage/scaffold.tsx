// Generated. Do not edit — regenerate with `specs react`.
import * as React from 'react';
import './styles.css';
import { PanelImageDefaults, type PanelImageProps } from './contract';
import { definedProps, restProps } from '../../_runtime';

export interface PanelImageScaffoldProps
  extends PanelImageProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof PanelImageProps | "className" | "style"> {
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const PanelImageOwned = [
  "platform",
  "className",
  "style",
] as const;

export function PanelImage(props: PanelImageScaffoldProps) {
  const p = { ...PanelImageDefaults, ...definedProps(props) } as PanelImageScaffoldProps;
  const rest = restProps(props, PanelImageOwned);
  return (
    <div
      className={['panel-image', p.className].filter(Boolean).join(' ')}
      data-element="root"
      data-platform={p.platform}
      {...rest}
      style={p.style}
    >
      <div className="panel-image__image" data-element="image">
      </div>
    </div>
  );
}
