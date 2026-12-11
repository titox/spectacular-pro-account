// Generated. Do not edit — regenerate with `specs react`.
import * as React from 'react';
import './styles.css';
import { type AiChatUserMessageProps } from './contract';
import { definedProps, restProps } from '../../_runtime';

export interface AiChatUserMessageScaffoldProps
  extends AiChatUserMessageProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof AiChatUserMessageProps | "className" | "style"> {
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const AiChatUserMessageOwned = [
  "className",
  "style",
] as const;

export function AiChatUserMessage(props: AiChatUserMessageScaffoldProps) {
  const p = definedProps(props) as AiChatUserMessageScaffoldProps;
  const rest = restProps(props, AiChatUserMessageOwned);
  return (
    <div
      className={['ai-chat-user-message', p.className].filter(Boolean).join(' ')}
      data-element="root"
      {...rest}
      style={p.style}
    >
      <span className="ai-chat-user-message__hey-flippy-write-me-a-script-for-building-an-analag-clock" data-element="heyFlippyWriteMeAScriptForBuildingAnAnalagClock">
        Hey Flippy! Write me a script for building an Analag Clock.
      </span>
    </div>
  );
}
