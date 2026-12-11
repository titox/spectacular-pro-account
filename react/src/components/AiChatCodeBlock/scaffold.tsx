// Generated. Do not edit — regenerate with `specs react`.
import * as React from 'react';
import './styles.css';
import { type AiChatCodeBlockProps } from './contract';
import { definedProps, restProps } from '../../_runtime';

export interface AiChatCodeBlockScaffoldProps
  extends AiChatCodeBlockProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof AiChatCodeBlockProps | "className" | "style" | "code"> {
  code?: React.ReactNode;
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const AiChatCodeBlockOwned = [
  "code",
  "className",
  "style",
] as const;

export function AiChatCodeBlock(props: AiChatCodeBlockScaffoldProps) {
  const p = definedProps(props) as AiChatCodeBlockScaffoldProps;
  const rest = restProps(props, AiChatCodeBlockOwned);
  return (
    <div
      className={['ai-chat-code-block', p.className].filter(Boolean).join(' ')}
      data-element="root"
      {...rest}
      style={p.style}
    >
      <div className="ai-chat-code-block__line-number" data-element="lineNumber">
        <span className="ai-chat-code-block__12345678910111213141516171819202122232425262728293031" data-element="12345678910111213141516171819202122232425262728293031">
          1
2
3
4
5
6
7
8
9
10
11
12
13
14
15
16
17
18
19
20
21
22
23
24
25
26
27
28
29
30
31
        </span>
      </div>
      <div className="ai-chat-code-block__code" data-element="code">
        {p.code}
      </div>
    </div>
  );
}
