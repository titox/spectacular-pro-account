// Generated. Do not edit — regenerate with `specs react`.
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { Search } from './component';
import { SearchDefaults } from './contract';

type StoryArgs = React.ComponentProps<typeof Search>;

/** A cleared text control reads as null, so a gated element disappears. */
const assembleArgs = (args: StoryArgs): React.ComponentProps<typeof Search> => {
  const rest = args;
  return {
    ...rest,
    ...(rest["value"] === '' ? { value: null } : {}),
  };
};

const meta = {
  title: 'Components/Search/React',
  id: 'components-search',
  component: Search,
  argTypes: {
    state: { control: 'select', options: ["default","disabled","hover","focus"], table: { defaultValue: { summary: "default" } } },
    valueType: { control: 'select', options: ["filled","placeholder"], table: { defaultValue: { summary: "placeholder" } } },
    value: { control: 'text' },
  },
  args: {
    ...SearchDefaults,
    value: "Value",
  },
  render: (args) => <Search {...assembleArgs(args)} />,
} satisfies Meta<StoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const ValueTypeFilled: Story = { args: { valueType: "filled" } };
export const StateDisabled: Story = { args: { state: "disabled" } };
export const StateHover: Story = { args: { state: "hover" } };
export const StateFocus: Story = { args: { state: "focus" } };
export const StateDisabledValueTypeFilled: Story = { args: { state: "disabled", valueType: "filled" } };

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
            <Search {...assembleArgs(args)} />
          </div>
        </div>
      </div>
      <div style={sheetSection}>
        <span style={sheetRowTitle}>valueType</span>
        <div style={sheetRow}>
          <div style={sheetCell}>
            <span style={sheetLabel}>filled</span>
            <Search {...assembleArgs({ ...args, valueType: "filled" })} />
          </div>
        </div>
      </div>
      <div style={sheetSection}>
        <span style={sheetRowTitle}>state</span>
        <div style={sheetRow}>
          <div style={sheetCell}>
            <span style={sheetLabel}>disabled</span>
            <Search {...assembleArgs({ ...args, state: "disabled" })} />
          </div>
          <div style={sheetCell}>
            <span style={sheetLabel}>hover</span>
            <Search {...assembleArgs({ ...args, state: "hover" })} />
          </div>
          <div style={sheetCell}>
            <span style={sheetLabel}>focus</span>
            <Search {...assembleArgs({ ...args, state: "focus" })} />
          </div>
        </div>
      </div>
      <div style={sheetSection}>
        <span style={sheetRowTitle}>Combinations</span>
        <div style={sheetRow}>
          <div style={sheetCell}>
            <span style={sheetLabel}>state: disabled · valueType: filled</span>
            <Search {...assembleArgs({ ...args, state: "disabled", valueType: "filled" })} />
          </div>
        </div>
      </div>
    </div>
  ),
};
