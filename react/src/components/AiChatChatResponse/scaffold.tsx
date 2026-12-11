// Generated. Do not edit — regenerate with `specs react`.
import * as React from 'react';
import './styles.css';
import { type AiChatChatResponseProps } from './contract';
import { definedProps, restProps, glyphUrl } from '../../_runtime';

export interface AiChatChatResponseScaffoldProps
  extends AiChatChatResponseProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof AiChatChatResponseProps | "className" | "style"> {
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const AiChatChatResponseOwned = [
  "className",
  "style",
] as const;

export function AiChatChatResponse(props: AiChatChatResponseScaffoldProps) {
  const p = definedProps(props) as AiChatChatResponseScaffoldProps;
  const rest = restProps(props, AiChatChatResponseOwned);
  return (
    <div
      className={['ai-chat-chat-response', p.className].filter(Boolean).join(' ')}
      data-element="root"
      {...rest}
      style={p.style}
    >
      <span className="ai-chat-chat-response__figma" data-element="figma" style={{ ['--glyph' as string]: glyphUrl("figma") } as React.CSSProperties} aria-hidden="true" />
      <span className="ai-chat-chat-response__sure-here-is-a-typescript-code-block-for-your-analog-clock-project-it-is-built-using-react-and-uses-the-local-time-for-london-england-as-standard-let-me-know-if-you-would-like-to-make-any-refinements-to-the-code" data-element="sureHereIsATypescriptCodeBlockForYourAnalogClockProjectItIsBuiltUsingReactAndUsesTheLocalTimeForLondonEnglandAsStandardLetMeKnowIfYouWouldLikeToMakeAnyRefinementsToTheCode">
        Sure. Here is a Typescript code block for your Analog Clock project. It is built using React, and uses the local time for London, England as standard. Let me know if you would like to make any refinements to the code.
      </span>
    </div>
  );
}
