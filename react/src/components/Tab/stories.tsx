// Generated. Do not edit — regenerate with `specs react`.
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { Tab } from './component';
import { TabDefaults } from './contract';

type StoryArgs = React.ComponentProps<typeof Tab>;

/** A cleared text control reads as null, so a gated element disappears. */
const assembleArgs = (args: StoryArgs): React.ComponentProps<typeof Tab> => {
  const rest = args;
  return {
    ...rest,
    ...(rest["label"] === '' ? { label: null } : {}),
  };
};

const meta = {
  title: 'Components/Tab/React',
  id: 'components-tab',
  component: Tab,
  argTypes: {
    state: { control: 'select', options: ["default","hover"], table: { defaultValue: { summary: "default" } } },
    active: { control: 'select', options: ["off","on"], table: { defaultValue: { summary: "off" } } },
    label: { control: 'text' },
  },
  args: {
    ...TabDefaults,
    label: "Label",
  },
  render: (args) => <Tab {...assembleArgs(args)} />,
} satisfies Meta<StoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const ActiveOn: Story = { args: { active: "on" } };
export const StateHover: Story = { args: { state: "hover" } };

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
            <Tab {...assembleArgs(args)} />
          </div>
        </div>
      </div>
      <div style={sheetSection}>
        <span style={sheetRowTitle}>active</span>
        <div style={sheetRow}>
          <div style={sheetCell}>
            <span style={sheetLabel}>on</span>
            <Tab {...assembleArgs({ ...args, active: "on" })} />
          </div>
        </div>
      </div>
      <div style={sheetSection}>
        <span style={sheetRowTitle}>state</span>
        <div style={sheetRow}>
          <div style={sheetCell}>
            <span style={sheetLabel}>hover</span>
            <Tab {...assembleArgs({ ...args, state: "hover" })} />
          </div>
        </div>
      </div>
    </div>
  ),
};
