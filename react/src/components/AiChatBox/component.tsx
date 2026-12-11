// Override of the generated scaffold: the emit repeated one Primary arrow-up button for all
// four; Figma has Image, Code and Mic as Subtle tool buttons, then the Primary send button.
// data-state carries the Active text colour to overrides.css.
import * as React from 'react';
import './styles.css';
import './overrides.css';
import { AiChatBoxDefaults, type AiChatBoxProps } from './contract';
import { definedProps, restProps } from '../../_runtime';
import { IconButton } from '../IconButton/scaffold';

export interface AiChatBoxScaffoldProps
  extends AiChatBoxProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof AiChatBoxProps | "className" | "style"> {
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const AiChatBoxOwned = [
  "state",
  "className",
  "style",
] as const;

export function AiChatBox(props: AiChatBoxScaffoldProps) {
  const p = { ...AiChatBoxDefaults, ...definedProps(props) } as AiChatBoxScaffoldProps;
  const rest = restProps(props, AiChatBoxOwned);
  return (
    <div
      className={['ai-chat-box', p.className].filter(Boolean).join(' ')}
      data-element="root"
      data-state={p.state}
      {...rest}
      style={p.style}
    >
      <span className="ai-chat-box__what-would-you-like-to-know" data-element="whatWouldYouLikeToKnow">
        What would you like to know?
      </span>
      <div className="ai-chat-box__block" data-element="block">
        <div className="ai-chat-box__block" data-element="block">
          <IconButton className="ai-chat-box__icon-button" data-element="iconButton" icon="image" variant="subtle" state="default" size="small" />
          <IconButton className="ai-chat-box__icon-button" data-element="iconButton" icon="code" variant="subtle" state="default" size="small" />
          <IconButton className="ai-chat-box__icon-button" data-element="iconButton" icon="mic" variant="subtle" state="default" size="small" />
        </div>
        <IconButton className="ai-chat-box__icon-button" data-element="iconButton" {...{ icon: "arrowUp", variant: "primary", state: "disabled", size: "small" }} {...(p.state === "active" ? { state: "default" } : {})} />
      </div>
    </div>
  );
}
