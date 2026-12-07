// Generated. Do not edit — regenerate with `specs react`.
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { InputField } from './component';
import { InputFieldDefaults } from './contract';

type StoryArgs = React.ComponentProps<typeof InputField>;

/** A cleared text control reads as null, so a gated element disappears. */
const assembleArgs = (args: StoryArgs): React.ComponentProps<typeof InputField> => {
  const rest = args;
  return {
    ...rest,
    ...(rest["label"] === '' ? { label: null } : {}),
    ...(rest["error"] === '' ? { error: null } : {}),
    ...(rest["description"] === '' ? { description: null } : {}),
    ...(rest["value"] === '' ? { value: null } : {}),
  };
};

const meta = {
  title: 'Components/Input Field/React',
  id: 'components-input-field',
  component: InputField,
  argTypes: {
    state: { control: 'select', options: ["disabled","default","error","hover","focus"], table: { defaultValue: { summary: "default" } } },
    valueType: { control: 'select', options: ["default","placeholder"], table: { defaultValue: { summary: "default" } } },
    label: { control: 'text' },
    error: { control: 'text' },
    description: { control: 'text' },
    value: { control: 'text' },
  },
  args: {
    ...InputFieldDefaults,
    label: "Label",
    value: "Value",
  },
  render: (args) => <InputField {...assembleArgs(args)} />,
} satisfies Meta<StoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const ValueTypePlaceholder: Story = { args: { valueType: "placeholder" } };
export const StateDisabled: Story = { args: { state: "disabled" } };
export const StateError: Story = { args: { state: "error" } };
export const StateHover: Story = { args: { state: "hover" } };
export const StateFocus: Story = { args: { state: "focus" } };
export const WithError: Story = { args: { error: "Error" } };
export const WithDescription: Story = { args: { description: "Description" } };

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
            <InputField {...assembleArgs(args)} />
          </div>
        </div>
      </div>
      <div style={sheetSection}>
        <span style={sheetRowTitle}>valueType</span>
        <div style={sheetRow}>
          <div style={sheetCell}>
            <span style={sheetLabel}>placeholder</span>
            <InputField {...assembleArgs({ ...args, valueType: "placeholder" })} />
          </div>
        </div>
      </div>
      <div style={sheetSection}>
        <span style={sheetRowTitle}>state</span>
        <div style={sheetRow}>
          <div style={sheetCell}>
            <span style={sheetLabel}>disabled</span>
            <InputField {...assembleArgs({ ...args, state: "disabled" })} />
          </div>
          <div style={sheetCell}>
            <span style={sheetLabel}>error</span>
            <InputField {...assembleArgs({ ...args, state: "error" })} />
          </div>
          <div style={sheetCell}>
            <span style={sheetLabel}>hover</span>
            <InputField {...assembleArgs({ ...args, state: "hover" })} />
          </div>
          <div style={sheetCell}>
            <span style={sheetLabel}>focus</span>
            <InputField {...assembleArgs({ ...args, state: "focus" })} />
          </div>
        </div>
      </div>
    </div>
  ),
};
