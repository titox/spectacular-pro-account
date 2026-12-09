// Generated. Do not edit — regenerate with `specs react`.
import * as React from 'react';
import './styles.css';
import { PanelImageContentDefaults, type PanelImageContentProps } from './contract';
import { definedProps, restProps } from '../../_runtime';

export interface PanelImageContentScaffoldProps
  extends PanelImageContentProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof PanelImageContentProps | "className" | "style" | "textContentFlow"> {
  textContentFlow?: React.ReactNode;
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const PanelImageContentOwned = [
  "platform",
  "textContentFlow",
  "className",
  "style",
] as const;

export function PanelImageContent(props: PanelImageContentScaffoldProps) {
  const p = { ...PanelImageContentDefaults, ...definedProps(props) } as PanelImageContentScaffoldProps;
  const rest = restProps(props, PanelImageContentOwned);
  return (
    <div
      className={['panel-image-content', p.className].filter(Boolean).join(' ')}
      data-element="root"
      data-platform={p.platform}
      {...rest}
      style={p.style}
    >
      <div className="panel-image-content__image" data-element="image">
      </div>
      <div className="panel-image-content__text-content-flow" data-element="textContentFlow">
        {p.textContentFlow}
      </div>
    </div>
  );
}
