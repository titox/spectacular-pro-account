// Hand-written entry point: emit uses this file in place of scaffold.tsx.
// It marks the valueType on the root (the textbox role folds the value into an
// <input>, so the emitted DOM no longer carries it) and adds the overrides.
import * as React from 'react';
import './overrides.css';
import { DatePickerField as Scaffold, type DatePickerFieldScaffoldProps } from './scaffold';

export type { DatePickerFieldScaffoldProps } from './scaffold';

export function DatePickerField(props: DatePickerFieldScaffoldProps) {
  const extra = { 'data-value-type': props.valueType ?? 'default' } as Record<string, string>;
  return <Scaffold {...props} {...extra} />;
}
