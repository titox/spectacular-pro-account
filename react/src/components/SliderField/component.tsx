// Override of the generated scaffold (see overrides.css).
// The emit nests the label, the output and the track inside each other; this version draws
// a header row (label and output), the track with its two knobs, and the description.
import * as React from 'react';
import './styles.css';
import './overrides.css';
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
      <div className="slider-field__header" data-element="header">
        <span className="slider-field__label" data-element="label">
          {p.label}
        </span>
        <div className="slider-field__slider-output" data-element="sliderOutput">
          <span className="slider-field__prefix" data-element="prefix">
            $
          </span>
          <span className="slider-field__value" data-element="value">
            0-100
          </span>
        </div>
      </div>
      <div className="slider-field__slider" data-element="slider">
        <div className="slider-field__block" data-element="block">
          <div className="slider-field__knob-start" data-element="knobStart"></div>
          <div className="slider-field__knob-end" data-element="knobEnd"></div>
        </div>
      </div>
      {p.description != null && (
        <span className="slider-field__description" data-element="description">
          {p.description}
        </span>
      )}
    </div>
  );
}
