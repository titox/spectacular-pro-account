// Generated. Do not edit — regenerate with `specs react`.
import * as React from 'react';
import './styles.css';
import { TextLinkListDefaults, type TextLinkListProps } from './contract';
import { definedProps, restProps } from '../../_runtime';
import { TextStrong } from '../TextStrong/component';

export interface TextLinkListScaffoldProps
  extends TextLinkListProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof TextLinkListProps | "className" | "style" | "slot"> {
  slot?: React.ReactNode;
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const TextLinkListOwned = [
  "density",
  "hasTitle",
  "slot",
  "className",
  "style",
] as const;

export function TextLinkList(props: TextLinkListScaffoldProps) {
  const p = { ...TextLinkListDefaults, ...definedProps(props) } as TextLinkListScaffoldProps;
  const rest = restProps(props, TextLinkListOwned);
  return (
    <div
      className={['text-link-list', p.className].filter(Boolean).join(' ')}
      data-element="root"
      data-density={p.density}
      {...rest}
      style={p.style}
    >
      {p.hasTitle && (
        <div className="text-link-list__title" data-element="title">
          <TextStrong className="text-link-list__text-strong" data-element="textStrong" {...{ text: "Text Strong" }} />
        </div>
      )}
      <div className="text-link-list__slot" data-element="slot">
        {p.slot}
      </div>
    </div>
  );
}
