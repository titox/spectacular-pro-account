// Generated. Do not edit — regenerate with `specs react`.
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { CheckboxField } from './scaffold';
import { CheckboxFieldDefaults } from './contract';

type StoryArgs = React.ComponentProps<typeof CheckboxField>;

/** A cleared text control reads as null, so a gated element disappears. */
const assembleArgs = (args: StoryArgs): React.ComponentProps<typeof CheckboxField> => {
  const rest = args;
  return {
    ...rest,
    ...(rest["description"] === '' ? { description: null } : {}),
    ...(rest["label"] === '' ? { label: null } : {}),
    ...(rest["error"] === '' ? { error: null } : {}),
  };
};

const meta = {
  title: 'Components/Checkbox Field/React',
  id: 'components-checkbox-field',
  component: CheckboxField,
  argTypes: {
    state: { control: 'select', options: ["default","disabled","hover","focus","error","pressed"], table: { defaultValue: { summary: "default" } } },
    valueType: { control: 'select', options: ["unchecked","checked","indeterminate"], table: { defaultValue: { summary: "checked" } } },
    hasDescription: { table: { defaultValue: { summary: "true" } } },
    description: { control: 'text' },
    label: { control: 'text' },
    hasError: { table: { defaultValue: { summary: "false" } } },
    error: { control: 'text' },
    required: { table: { defaultValue: { summary: "true" } } },
  },
  args: {
    ...CheckboxFieldDefaults,
    description: "Description",
    label: "Label",
    error: "Error",
  },
  render: (args) => <CheckboxField {...assembleArgs(args)} />,
} satisfies Meta<StoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const ValueTypeUnchecked: Story = { args: { valueType: "unchecked" } };
export const ValueTypeIndeterminate: Story = { args: { valueType: "indeterminate" } };
export const StateDisabled: Story = { args: { state: "disabled" } };
export const StateHover: Story = { args: { state: "hover" } };
export const StateFocus: Story = { args: { state: "focus" } };
export const StateError: Story = { args: { state: "error" } };
export const StatePressed: Story = { args: { state: "pressed" } };
export const StateDisabledValueTypeIndeterminate: Story = { args: { state: "disabled", valueType: "indeterminate" } };
export const StateHoverValueTypeUnchecked: Story = { args: { state: "hover", valueType: "unchecked" } };

const sheetCell: React.CSSProperties = { display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 8 };
const sheetLabel: React.CSSProperties = { font: "11px system-ui", color: "#666" };
const sheetRow: React.CSSProperties = { display: "flex", flexWrap: "wrap", gap: "24px 32px", alignItems: "flex-start" };
const sheetRowTitle: React.CSSProperties = { font: "600 12px system-ui", color: "#111", textTransform: "capitalize" };
const sheetSection: React.CSSProperties = { display: "flex", flexDirection: "column", gap: 12 };

export const StickerSheet: Story = {
  parameters: { layout: 'padded', controls: { disable: true } },
  render: (args) => (
    <div style={{ display: "flex", flexDirection: "column", gap: 40 }}>
      <div style={sheetSection}>
        <span style={sheetRowTitle}>Default</span>
        <div style={sheetRow}>
          <div style={sheetCell}>
            <span style={sheetLabel}>Default</span>
            <CheckboxField {...assembleArgs(args)} />
          </div>
        </div>
      </div>
      <div style={sheetSection}>
        <span style={sheetRowTitle}>valueType</span>
        <div style={sheetRow}>
          <div style={sheetCell}>
            <span style={sheetLabel}>unchecked</span>
            <CheckboxField {...assembleArgs({ ...args, valueType: "unchecked" })} />
          </div>
          <div style={sheetCell}>
            <span style={sheetLabel}>indeterminate</span>
            <CheckboxField {...assembleArgs({ ...args, valueType: "indeterminate" })} />
          </div>
        </div>
      </div>
      <div style={sheetSection}>
        <span style={sheetRowTitle}>state</span>
        <div style={sheetRow}>
          <div style={sheetCell}>
            <span style={sheetLabel}>disabled</span>
            <CheckboxField {...assembleArgs({ ...args, state: "disabled" })} />
          </div>
          <div style={sheetCell}>
            <span style={sheetLabel}>hover</span>
            <CheckboxField {...assembleArgs({ ...args, state: "hover" })} />
          </div>
          <div style={sheetCell}>
            <span style={sheetLabel}>focus</span>
            <CheckboxField {...assembleArgs({ ...args, state: "focus" })} />
          </div>
          <div style={sheetCell}>
            <span style={sheetLabel}>error</span>
            <CheckboxField {...assembleArgs({ ...args, state: "error" })} />
          </div>
          <div style={sheetCell}>
            <span style={sheetLabel}>pressed</span>
            <CheckboxField {...assembleArgs({ ...args, state: "pressed" })} />
          </div>
        </div>
      </div>
      <div style={sheetSection}>
        <span style={sheetRowTitle}>Combinations</span>
        <div style={sheetRow}>
          <div style={sheetCell}>
            <span style={sheetLabel}>state: disabled · valueType: indeterminate</span>
            <CheckboxField {...assembleArgs({ ...args, state: "disabled", valueType: "indeterminate" })} />
          </div>
          <div style={sheetCell}>
            <span style={sheetLabel}>state: hover · valueType: unchecked</span>
            <CheckboxField {...assembleArgs({ ...args, state: "hover", valueType: "unchecked" })} />
          </div>
        </div>
      </div>
    </div>
  ),
};
