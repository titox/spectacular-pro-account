// Generated. Do not edit — regenerate with `specs react`.
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { NavigationPill } from './scaffold';
import { NavigationPillDefaults } from './contract';

type StoryArgs = React.ComponentProps<typeof NavigationPill>;

/** A cleared text control reads as null, so a gated element disappears. */
const assembleArgs = (args: StoryArgs): React.ComponentProps<typeof NavigationPill> => {
  const rest = args;
  return {
    ...rest,
    ...(rest["label"] === '' ? { label: null } : {}),
  };
};

const meta = {
  title: 'Components/Navigation Pill/React',
  id: 'components-navigation-pill',
  component: NavigationPill,
  argTypes: {
    state: { control: 'select', options: ["default","active","hover","focus","disabled"], table: { defaultValue: { summary: "default" } } },
    label: { control: 'text' },
  },
  args: {
    ...NavigationPillDefaults,
    label: "Link",
  },
  render: (args) => <NavigationPill {...assembleArgs(args)} />,
} satisfies Meta<StoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const StateActive: Story = { args: { state: "active" } };
export const StateHover: Story = { args: { state: "hover" } };
export const StateFocus: Story = { args: { state: "focus" } };
export const StateDisabled: Story = { args: { state: "disabled" } };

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
            <NavigationPill {...assembleArgs(args)} />
          </div>
        </div>
      </div>
      <div style={sheetSection}>
        <span style={sheetRowTitle}>state</span>
        <div style={sheetRow}>
          <div style={sheetCell}>
            <span style={sheetLabel}>active</span>
            <NavigationPill {...assembleArgs({ ...args, state: "active" })} />
          </div>
          <div style={sheetCell}>
            <span style={sheetLabel}>hover</span>
            <NavigationPill {...assembleArgs({ ...args, state: "hover" })} />
          </div>
          <div style={sheetCell}>
            <span style={sheetLabel}>focus</span>
            <NavigationPill {...assembleArgs({ ...args, state: "focus" })} />
          </div>
          <div style={sheetCell}>
            <span style={sheetLabel}>disabled</span>
            <NavigationPill {...assembleArgs({ ...args, state: "disabled" })} />
          </div>
        </div>
      </div>
    </div>
  ),
};
