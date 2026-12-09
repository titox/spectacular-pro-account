// Generated. Do not edit — regenerate with `specs react`.
import * as React from 'react';
import './styles.css';
import { HeroNewsletterDefaults, type HeroNewsletterProps } from './contract';
import { definedProps, restProps } from '../../_runtime';
import { TextContentTitle } from '../TextContentTitle/scaffold';
import { FormNewsletter } from '../FormNewsletter/scaffold';

export interface HeroNewsletterScaffoldProps
  extends HeroNewsletterProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof HeroNewsletterProps | "className" | "style"> {
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const HeroNewsletterOwned = [
  "platform",
  "className",
  "style",
] as const;

export function HeroNewsletter(props: HeroNewsletterScaffoldProps) {
  const p = { ...HeroNewsletterDefaults, ...definedProps(props) } as HeroNewsletterScaffoldProps;
  const rest = restProps(props, HeroNewsletterOwned);
  return (
    <div
      className={['hero-newsletter', p.className].filter(Boolean).join(' ')}
      data-element="root"
      {...rest}
      style={p.style}
    >
      <TextContentTitle className="hero-newsletter__text-content-title" data-element="textContentTitle" {...{ subtitle: "Subtitle", title: "Title", align: "center" }} />
      <FormNewsletter className="hero-newsletter__form-newsletter" data-element="formNewsletter" />
    </div>
  );
}
