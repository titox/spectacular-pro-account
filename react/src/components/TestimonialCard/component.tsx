// Override of the generated scaffold: card fidelity fixes (see overrides.css).
import * as React from 'react';
import './styles.css';
import './overrides.css';
import { type TestimonialCardProps } from './contract';
import { definedProps, restProps } from '../../_runtime';
import { TextHeading } from '../TextHeading/scaffold';
import { AvatarBlock } from '../AvatarBlock/component';

export interface TestimonialCardScaffoldProps
  extends TestimonialCardProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof TestimonialCardProps | "className" | "style"> {
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const TestimonialCardOwned = [
  "className",
  "style",
] as const;

export function TestimonialCard(props: TestimonialCardScaffoldProps) {
  const p = definedProps(props) as TestimonialCardScaffoldProps;
  const rest = restProps(props, TestimonialCardOwned);
  return (
    <div
      className={['testimonial-card', p.className].filter(Boolean).join(' ')}
      data-element="root"
      {...rest}
      style={p.style}
    >
      <TextHeading className="testimonial-card__text-heading" data-element="textHeading" {...{ text: "“Quote”" }} />
      <AvatarBlock className="testimonial-card__avatar-block" data-element="avatarBlock" {...{ description: "Description", title: "Title" }} />
    </div>
  );
}
