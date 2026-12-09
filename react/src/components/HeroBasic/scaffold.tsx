// Generated. Do not edit — regenerate with `specs react`.
import * as React from 'react';
import './styles.css';
import { HeroBasicDefaults, type HeroBasicProps } from './contract';
import { definedProps, restProps } from '../../_runtime';
import { TextContentTitle } from '../TextContentTitle/scaffold';

export interface HeroBasicScaffoldProps
  extends HeroBasicProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof HeroBasicProps | "className" | "style"> {
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const HeroBasicOwned = [
  "platform",
  "className",
  "style",
] as const;

export function HeroBasic(props: HeroBasicScaffoldProps) {
  const p = { ...HeroBasicDefaults, ...definedProps(props) } as HeroBasicScaffoldProps;
  const rest = restProps(props, HeroBasicOwned);
  return (
    <div
      className={['hero-basic', p.className].filter(Boolean).join(' ')}
      data-element="root"
      data-platform={p.platform}
      {...rest}
      style={p.style}
    >
      <TextContentTitle className="hero-basic__text-content-title" data-element="textContentTitle" {...{ subtitle: "Subtitle", title: "Title", align: "center" }} />
    </div>
  );
}
