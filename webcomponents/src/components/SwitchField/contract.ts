// Generated. Do not edit — regenerate with `specs webcomponents`.

export type SwitchFieldState =
  | 'disabled'
  | 'default'
  | 'hover'
  | 'focus';
export type SwitchFieldValueType =
  | 'unchecked'
  | 'checked';

export interface SwitchFieldProps {
  state?: SwitchFieldState;
  valueType?: SwitchFieldValueType;
  description?: string | null;
  label?: string | null;
  /** Fires after the on/off state flips. */
  onChange?: (e: Event) => void;
  /** What happens on blur — typically validation — is the consumer's. */
  onBlur?: (e: FocusEvent) => void;
  /** Form submission identity. */
  name?: string;
  /** Submitted value. */
  value?: string;
}

export const SwitchFieldDefaults = {
  state: "default",
  valueType: "checked",
} satisfies SwitchFieldProps;
