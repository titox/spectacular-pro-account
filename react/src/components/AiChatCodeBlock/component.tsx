// Override of the generated scaffold: JSX text collapsed the line numbers and the code onto one
// line, and the emit lost Figma's syntax colours. Line numbers are a string; Figma's sample code
// (recognised by its text) renders as coloured runs from figmaSample.ts.
import * as React from 'react';
import './styles.css';
import './overrides.css';
import { SAMPLE_TEXT, SAMPLE_RUNS, normaliseCode } from './figmaSample';

const LINE_NUMBERS = Array.from({ length: 31 }, (_, i) => String(i + 1)).join('\n');

function textOf(node: React.ReactNode): string {
  if (node == null || typeof node === 'boolean') return '';
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(textOf).join('');
  if (React.isValidElement(node)) return textOf((node.props as { children?: React.ReactNode }).children);
  return '';
}

const isSample = (code: React.ReactNode) => normaliseCode(textOf(code)) === normaliseCode(SAMPLE_TEXT);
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
          {LINE_NUMBERS}
        </span>
      </div>
      <div className="ai-chat-code-block__code" data-element="code">
        {isSample(p.code)
          ? <span className="ai-chat-code-block__sample">{SAMPLE_RUNS.map(([text, colour], i) => (
              <span key={i} className="ai-chat-code-block__run" style={{ color: `var(--color-primitives-${colour})` }}>{text}</span>
            ))}</span>
          : p.code}
      </div>
    </div>
  );
}
