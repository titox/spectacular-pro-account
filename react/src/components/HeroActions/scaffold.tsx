// Generated. Do not edit — regenerate with `specs react`.
import * as React from 'react';
import './styles.css';
import { HeroActionsDefaults, type HeroActionsProps } from './contract';
import { definedProps, restProps } from '../../_runtime';
import { TextContentTitle } from '../TextContentTitle/scaffold';
import { ButtonGroup } from '../ButtonGroup/component';

export interface HeroActionsScaffoldProps
  extends HeroActionsProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof HeroActionsProps | "className" | "style"> {
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const HeroActionsOwned = [
  "platform",
  "className",
  "style",
] as const;

export function HeroActions(props: HeroActionsScaffoldProps) {
  const p = { ...HeroActionsDefaults, ...definedProps(props) } as HeroActionsScaffoldProps;
  const rest = restProps(props, HeroActionsOwned);
  return (
    <div
      className={['hero-actions', p.className].filter(Boolean).join(' ')}
      data-element="root"
      data-platform={p.platform}
      {...rest}
      style={p.style}
    >
      <TextContentTitle className="hero-actions__text-content-title" data-element="textContentTitle" {...{ subtitle: "Subtitle", title: "Title", align: "center" }} />
      <ButtonGroup className="hero-actions__button-group" data-element="buttonGroup" {...{ buttonEnd: true, buttonStart: true, align: "justify" }} />
    </div>
  );
}
