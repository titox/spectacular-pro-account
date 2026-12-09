// Generated. Do not edit — regenerate with `specs react`.
import * as React from 'react';
import './styles.css';
import { AccordionItemDefaults, type AccordionItemProps } from './contract';
import { definedProps, restProps, glyphUrl } from '../../_runtime';

export interface AccordionItemScaffoldProps
  extends AccordionItemProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof AccordionItemProps | "className" | "style"> {
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const AccordionItemOwned = [
  "state",
  "title",
  "content",
  "className",
  "style",
] as const;

export function AccordionItem(props: AccordionItemScaffoldProps) {
  const p = { ...AccordionItemDefaults, ...definedProps(props) } as AccordionItemScaffoldProps;
  const rest = restProps(props, AccordionItemOwned);
  return (
    <div
      className={['accordion-item', p.className].filter(Boolean).join(' ')}
      data-element="root"
      {...rest}
      style={p.style}
    >
      <div className="accordion-item__accordion-title" data-element="accordionTitle">
        <span className="accordion-item__title" data-element="title">
          {p.title}
        </span>
        {p.state === "open" && (
          <span className="accordion-item__chevron-up" data-element="chevronUp" style={{ ['--glyph' as string]: glyphUrl("chevron-up") } as React.CSSProperties} aria-hidden="true" />
        )}
        <span className="accordion-item__chevron-down" data-element="chevronDown" style={{ ['--glyph' as string]: glyphUrl("chevron-down") } as React.CSSProperties} aria-hidden="true" />
      </div>
      {p.state === "open" && (
        <div className="accordion-item__accordion-content" data-element="accordionContent">
          <span className="accordion-item__body" data-element="body">
            {p.content}
          </span>
        </div>
      )}
    </div>
  );
}
