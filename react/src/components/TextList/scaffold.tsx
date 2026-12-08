// Generated. Do not edit — regenerate with `specs react`.
import * as React from 'react';
import './styles.css';
import { TextListDefaults, type TextListProps } from './contract';
import { definedProps, restProps } from '../../_runtime';
import { TextStrong } from '../TextStrong/component';

export interface TextListScaffoldProps
  extends TextListProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof TextListProps | "className" | "style" | "slot"> {
  slot?: React.ReactNode;
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const TextListOwned = [
  "density",
  "hasTitle",
  "slot",
  "className",
  "style",
] as const;

export function TextList(props: TextListScaffoldProps) {
  const p = { ...TextListDefaults, ...definedProps(props) } as TextListScaffoldProps;
  const rest = restProps(props, TextListOwned);
  return (
    <div
      className={['text-list', p.className].filter(Boolean).join(' ')}
      data-element="root"
      data-density={p.density}
      {...rest}
      style={p.style}
    >
      {p.hasTitle && (
        <div className="text-list__title" data-element="title">
          <TextStrong className="text-list__text-strong" data-element="textStrong" {...{ text: "Text Strong" }} />
        </div>
      )}
      <div className="text-list__slot" data-element="slot">
        {p.slot}
      </div>
    </div>
  );
}
