// Generated. Do not edit — regenerate with `specs react`.
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { SwitchField } from './component';
import { SwitchFieldDefaults } from './contract';

type StoryArgs = React.ComponentProps<typeof SwitchField>;

/** A cleared text control reads as null, so a gated element disappears. */
const assembleArgs = (args: StoryArgs): React.ComponentProps<typeof SwitchField> => {
  const rest = args;
  return {
    ...rest,
    ...(rest["description"] === '' ? { description: null } : {}),
    ...(rest["label"] === '' ? { label: null } : {}),
  };
};

const meta = {
  title: 'Components/Switch Field/React',
  id: 'components-switch-field',
  component: SwitchField,
  argTypes: {
    state: { control: 'select', options: ["disabled","default","hover","focus"], table: { defaultValue: { summary: "default" } } },
    valueType: { control: 'select', options: ["unchecked","checked"], table: { defaultValue: { summary: "checked" } } },
    description: { control: 'text' },
    label: { control: 'text' },
  },
  args: {
    ...SwitchFieldDefaults,
    description: "Description",
    label: "Label",
  },
  render: (args) => <SwitchField {...assembleArgs(args)} />,
} satisfies Meta<StoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const ValueTypeUnchecked: Story = { args: { valueType: "unchecked" } };
export const StateDisabled: Story = { args: { state: "disabled" } };
export const StateHover: Story = { args: { state: "hover" } };
export const StateFocus: Story = { args: { state: "focus" } };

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
            <SwitchField {...assembleArgs(args)} />
          </div>
        </div>
      </div>
      <div style={sheetSection}>
        <span style={sheetRowTitle}>valueType</span>
        <div style={sheetRow}>
          <div style={sheetCell}>
            <span style={sheetLabel}>unchecked</span>
            <SwitchField {...assembleArgs({ ...args, valueType: "unchecked" })} />
          </div>
        </div>
      </div>
      <div style={sheetSection}>
        <span style={sheetRowTitle}>state</span>
        <div style={sheetRow}>
          <div style={sheetCell}>
            <span style={sheetLabel}>disabled</span>
            <SwitchField {...assembleArgs({ ...args, state: "disabled" })} />
          </div>
          <div style={sheetCell}>
            <span style={sheetLabel}>hover</span>
            <SwitchField {...assembleArgs({ ...args, state: "hover" })} />
          </div>
          <div style={sheetCell}>
            <span style={sheetLabel}>focus</span>
            <SwitchField {...assembleArgs({ ...args, state: "focus" })} />
          </div>
        </div>
      </div>
    </div>
  ),
};
