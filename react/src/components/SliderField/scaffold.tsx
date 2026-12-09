// Generated. Do not edit — regenerate with `specs react`.
import * as React from 'react';
import './styles.css';
import { SliderFieldDefaults, type SliderFieldProps } from './contract';
import { definedProps, restProps } from '../../_runtime';

export interface SliderFieldScaffoldProps
  extends SliderFieldProps,
    Omit<React.ComponentPropsWithRef<'div'>, keyof SliderFieldProps | "className" | "style"> {
  /** Merged onto the root, so a caller can place and size this component. */
  className?: string;
  style?: React.CSSProperties;
}

const SliderFieldOwned = [
  "state",
  "label",
  "description",
  "hasLabel",
  "className",
  "style",
] as const;

export function SliderField(props: SliderFieldScaffoldProps) {
  const p = { ...SliderFieldDefaults, ...definedProps(props) } as SliderFieldScaffoldProps;
  const rest = restProps(props, SliderFieldOwned);
  return (
    <div
      className={['slider-field', p.className].filter(Boolean).join(' ')}
      data-element="root"
      aria-disabled={p.state === "disabled" ? 'true' : undefined}
      {...rest}
      style={p.style}
    >
      <span className="slider-field__label" data-element="label">
        {p.state === "focus" ? "Label" : (p.state === "hover" ? "Label" : (p.label))}
        <span className="slider-field__label" data-element="label">
          {p.state === "focus" ? "Label" : (p.state === "hover" ? "Label" : (p.label))}
        </span>
        <div className="slider-field__slider-output" data-element="sliderOutput">
          <span className="slider-field__prefix" data-element="prefix">
            $
          </span>
          <span className="slider-field__value" data-element="value">
            0-100
          </span>
        </div>
      </span>
      <div className="slider-field__slider" data-element="slider">
        <div className="slider-field__block" data-element="block">
          <div className="slider-field__knob-start" data-element="knobStart">
          </div>
          <div className="slider-field__slider" data-element="slider">
          </div>
          <div className="slider-field__knob-end" data-element="knobEnd">
          </div>
        </div>
      </div>
      {p.description != null && (
        <span className="slider-field__description" data-element="description">
          {p.state === "focus" ? "Description" : (p.state === "hover" ? "Description" : (p.description))}
        </span>
      )}
    </div>
  );
}
