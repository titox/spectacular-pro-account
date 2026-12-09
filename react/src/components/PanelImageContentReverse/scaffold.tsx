// Generated. Do not edit — regenerate with `specs react`.
import * as React from 'react';
import './styles.css';
import { PanelImageContentReverseDefaults, type PanelImageContentReverseProps } from './contract';
import { definedProps, restProps } from '../../_runtime';

export interface PanelImageContentReverseScaffoldProps
  extends PanelImageContentReverseProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof PanelImageContentReverseProps | "className" | "style" | "textContentFlow"> {
  textContentFlow?: React.ReactNode;
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const PanelImageContentReverseOwned = [
  "platform",
  "textContentFlow",
  "className",
  "style",
] as const;

export function PanelImageContentReverse(props: PanelImageContentReverseScaffoldProps) {
  const p = { ...PanelImageContentReverseDefaults, ...definedProps(props) } as PanelImageContentReverseScaffoldProps;
  const rest = restProps(props, PanelImageContentReverseOwned);
  return (
    <div
      className={['panel-image-content-reverse', p.className].filter(Boolean).join(' ')}
      data-element="root"
      data-platform={p.platform}
      {...rest}
      style={p.style}
    >
      <div className="panel-image-content-reverse__text-content-flow" data-element="textContentFlow">
        {p.textContentFlow}
      </div>
      <div className="panel-image-content-reverse__image" data-element="image">
      </div>
    </div>
  );
}
