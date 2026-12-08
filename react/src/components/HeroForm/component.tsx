// Override of the generated scaffold: card fidelity fixes (see overrides.css).
import * as React from 'react';
import './styles.css';
import './overrides.css';
import { HeroFormDefaults, type HeroFormProps } from './contract';
import { definedProps, restProps } from '../../_runtime';
import { TextContentTitle } from '../TextContentTitle/scaffold';
import { FormContact } from '../FormContact/component';

export interface HeroFormScaffoldProps
  extends HeroFormProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof HeroFormProps | "className" | "style"> {
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const HeroFormOwned = [
  "platform",
  "className",
  "style",
] as const;

export function HeroForm(props: HeroFormScaffoldProps) {
  const p = { ...HeroFormDefaults, ...definedProps(props) } as HeroFormScaffoldProps;
  const rest = restProps(props, HeroFormOwned);
  return (
    <div
      className={['hero-form', p.className].filter(Boolean).join(' ')}
      data-element="root"
      data-platform={p.platform}
      {...rest}
      style={p.style}
    >
      <TextContentTitle className="hero-form__text-content-title" data-element="textContentTitle" {...{ subtitle: "Subtitle", title: "Title", align: "center" }} />
      <FormContact className="hero-form__form-contact" data-element="formContact" />
    </div>
  );
}
