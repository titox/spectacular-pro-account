// Hand-written entry point: emit uses this file in place of scaffold.tsx.
// It marks the valueType on the root (the emitted DOM does not carry it once the
// textbox role folds the value into an <input>) and adds the hand-written overrides.
import * as React from 'react';
import './overrides.css';
import { InputField as InputFieldScaffold, type InputFieldScaffoldProps } from './scaffold';

export type { InputFieldScaffoldProps } from './scaffold';

export function InputField(props: InputFieldScaffoldProps) {
  const extra = { 'data-value-type': props.valueType ?? 'default' } as Record<string, string>;
  return <InputFieldScaffold {...props} {...extra} />;
}
