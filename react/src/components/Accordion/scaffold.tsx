// Generated. Do not edit — regenerate with `specs react`.
import * as React from 'react';
import './styles.css';
import { type AccordionProps } from './contract';
import { definedProps, restProps } from '../../_runtime';
import { AccordionItem } from '../AccordionItem/scaffold';

export interface AccordionScaffoldProps
  extends AccordionProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof AccordionProps | "className" | "style" | "items"> {
  items?: React.ReactNode;
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const AccordionOwned = [
  "items",
  "className",
  "style",
] as const;

export function Accordion(props: AccordionScaffoldProps) {
  const p = definedProps(props) as AccordionScaffoldProps;
  const rest = restProps(props, AccordionOwned);
  return (
    <div
      className={['accordion', p.className].filter(Boolean).join(' ')}
      data-element="root"
      {...rest}
      style={p.style}
    >
      <AccordionItem className="accordion__accordion-item" data-element="accordionItem" {...{ content: "Answer the frequently asked question in a simple sentence, a longish paragraph, or even in a list.", title: "Title", state: "open" }} />
      <div className="accordion__items" data-element="items">
        {p.items}
      </div>
    </div>
  );
}
