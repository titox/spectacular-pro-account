// Override of the generated scaffold: loads overrides.css so the Code Block fills the
// Conversation width as in Figma.
import * as React from 'react';
import './styles.css';
import './overrides.css';
import { type AiConversationProps } from './contract';
import { definedProps, restProps } from '../../_runtime';

export interface AiConversationScaffoldProps
  extends AiConversationProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof AiConversationProps | "className" | "style"> {
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const AiConversationOwned = [
  "content",
  "className",
  "style",
] as const;

export function AiConversation(props: AiConversationScaffoldProps) {
  const p = definedProps(props) as AiConversationScaffoldProps;
  const rest = restProps(props, AiConversationOwned);
  return (
    <div
      className={['ai-conversation', p.className].filter(Boolean).join(' ')}
      data-element="root"
      {...rest}
      style={p.style}
    >
      {props.children}
    </div>
  );
}
