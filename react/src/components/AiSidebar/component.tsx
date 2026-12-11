// Override of the generated scaffold: every Figma frame is named "Block", so the emit gave them
// one class and one row layout, turned the hidden Search icon into a Search field and left the
// chat list slot empty. Extra classes and the five Figma chat rows restore it.
import * as React from 'react';
import './styles.css';
import './overrides.css';
import { type AiSidebarProps } from './contract';
import { definedProps, restProps, glyphUrl } from '../../_runtime';
import { Search } from '../Search/component';
import { Avatar } from '../Avatar/component';

export interface AiSidebarScaffoldProps
  extends AiSidebarProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof AiSidebarProps | "className" | "style"> {
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const AiSidebarOwned = [
  "block",
  "className",
  "style",
] as const;

export function AiSidebar(props: AiSidebarScaffoldProps) {
  const p = definedProps(props) as AiSidebarScaffoldProps;
  const rest = restProps(props, AiSidebarOwned);
  return (
    <div
      className={['ai-sidebar', p.className].filter(Boolean).join(' ')}
      data-element="root"
      {...rest}
      style={p.style}
    >
      <div className="ai-sidebar__block ai-sidebar__top" data-element="block">
        <div className="ai-sidebar__block ai-sidebar__header" data-element="block">
          <span className="ai-sidebar__menu" data-element="menu" style={{ ['--glyph' as string]: glyphUrl("menu") } as React.CSSProperties} aria-hidden="true" />
          <span className="ai-sidebar__flippy-chats" data-element="flippyChats">
            Flippy chats
          </span>
          <span className="ai-sidebar__message-circle" data-element="messageCircle" style={{ ['--glyph' as string]: glyphUrl("message-circle") } as React.CSSProperties} aria-hidden="true" />
          <span className="ai-sidebar__plus-circle" data-element="plusCircle" style={{ ['--glyph' as string]: glyphUrl("plus-circle") } as React.CSSProperties} aria-hidden="true" />
        </div>
        <Search className="ai-sidebar__search" data-element="search" {...{ value: "Search", state: "default", valueType: "placeholder" }} />
        <div className="ai-sidebar__block ai-sidebar__chats-group" data-element="block">
          <div className="ai-sidebar__block ai-sidebar__chats-heading" data-element="block">
            <span className="ai-sidebar__chats" data-element="chats">
              Chats
            </span>
          </div>
          <div className="ai-sidebar__block ai-sidebar__chat-list" data-element="block">
            <span className="ai-sidebar__chat-item" data-element="chatItem" data-active="">Analog Clock React app</span>
            <span className="ai-sidebar__chat-item" data-element="chatItem">Simple Design System</span>
            <span className="ai-sidebar__chat-item" data-element="chatItem">Figma variable planning</span>
            <span className="ai-sidebar__chat-item" data-element="chatItem">OKCLH token algorithm</span>
            <span className="ai-sidebar__chat-item" data-element="chatItem">Component naming advice</span>
          </div>
        </div>
      </div>
      <div className="ai-sidebar__block ai-sidebar__footer" data-element="block">
        <Avatar className="ai-sidebar__avatar" data-element="avatar" {...{ initials: "F", type: "image", size: "small", shape: "circle" }} />
        <span className="ai-sidebar__flippy-figma-com" data-element="flippyFigmaCom">
          flippy@figma.com
        </span>
      </div>
    </div>
  );
}
