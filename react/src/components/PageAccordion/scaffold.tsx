// Generated. Do not edit — regenerate with `specs react`.
import * as React from 'react';
import './styles.css';
import { PageAccordionDefaults, type PageAccordionProps } from './contract';
import { definedProps, restProps } from '../../_runtime';
import { TextContentHeading } from '../TextContentHeading/component';
import { Accordion } from '../Accordion/scaffold';

export interface PageAccordionScaffoldProps
  extends PageAccordionProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof PageAccordionProps | "className" | "style"> {
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const PageAccordionOwned = [
  "platform",
  "className",
  "style",
] as const;

export function PageAccordion(props: PageAccordionScaffoldProps) {
  const p = { ...PageAccordionDefaults, ...definedProps(props) } as PageAccordionScaffoldProps;
  const rest = restProps(props, PageAccordionOwned);
  return (
    <div
      className={['page-accordion', p.className].filter(Boolean).join(' ')}
      data-element="root"
      data-platform={p.platform}
      {...rest}
      style={p.style}
    >
      <TextContentHeading className="page-accordion__text-content-heading" data-element="textContentHeading" {...{ subheading: "Subheading", heading: "Heading", align: "center" }} />
      <Accordion className="page-accordion__accordion" data-element="accordion" />
    </div>
  );
}
