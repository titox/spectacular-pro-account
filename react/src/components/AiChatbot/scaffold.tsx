// Generated. Do not edit — regenerate with `specs react`.
import * as React from 'react';
import './styles.css';
import { AiChatbotDefaults, type AiChatbotProps } from './contract';
import { definedProps, restProps } from '../../_runtime';

export interface AiChatbotScaffoldProps
  extends AiChatbotProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof AiChatbotProps | "className" | "style"> {
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const AiChatbotOwned = [
  "device",
  "className",
  "style",
] as const;

export function AiChatbot(props: AiChatbotScaffoldProps) {
  const p = { ...AiChatbotDefaults, ...definedProps(props) } as AiChatbotScaffoldProps;
  const rest = restProps(props, AiChatbotOwned);
  return (
    <div
      className={['ai-chatbot', p.className].filter(Boolean).join(' ')}
      data-element="root"
      data-device={p.device}
      {...rest}
      style={p.style}
    >
      <div className="ai-chatbot__sidebar" data-element="sidebar">
        {/* instance: aiSidebar — placeholder until instance slots land */}
      </div>
      <div className="ai-chatbot__block" data-element="block">
        <div className="ai-chatbot__conversation" data-element="conversation">
          {/* instance: aiConversation — placeholder until instance slots land */}
        </div>
        <div className="ai-chatbot__ai-chat-box" data-element="aiChatBox">
          {/* instance: aiChatBox — placeholder until instance slots land */}
        </div>
      </div>
    </div>
  );
}
