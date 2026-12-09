// Generated. Do not edit — regenerate with `specs react`.
import * as React from 'react';
import './styles.css';
import { HeroImageDefaults, type HeroImageProps } from './contract';
import { definedProps, restProps } from '../../_runtime';
import { TextContentTitle } from '../TextContentTitle/scaffold';
import { ButtonGroup } from '../ButtonGroup/component';

export interface HeroImageScaffoldProps
  extends HeroImageProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof HeroImageProps | "className" | "style"> {
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const HeroImageOwned = [
  "platform",
  "className",
  "style",
] as const;

export function HeroImage(props: HeroImageScaffoldProps) {
  const p = { ...HeroImageDefaults, ...definedProps(props) } as HeroImageScaffoldProps;
  const rest = restProps(props, HeroImageOwned);
  return (
    <div
      className={['hero-image', p.className].filter(Boolean).join(' ')}
      data-element="root"
      {...rest}
      style={p.style}
    >
      <TextContentTitle className="hero-image__text-content-title" data-element="textContentTitle" {...{ subtitle: "Subtitle", title: "Title", align: "center" }} />
      <ButtonGroup className="hero-image__button-group" data-element="buttonGroup" {...{ buttonEnd: true, buttonStart: true, align: "center" }} />
    </div>
  );
}
