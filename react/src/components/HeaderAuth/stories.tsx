// Generated. Do not edit — regenerate with `specs react`.
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { HeaderAuth } from './component';
import { HeaderAuthDefaults } from './contract';

const meta = {
  title: 'Components/Header Auth/React',
  id: 'components-header-auth',
  component: HeaderAuth,
  argTypes: {
    state: { control: 'select', options: ["logged in","logged out","logged in - hover"], table: { defaultValue: { summary: "logged out" } } },
  },
  args: {
    ...HeaderAuthDefaults,
  },
} satisfies Meta<typeof HeaderAuth>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const StateLoggedIn: Story = { args: { state: "logged in" } };
export const StateLoggedInHover: Story = { args: { state: "logged in - hover" } };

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
            <HeaderAuth {...args} />
          </div>
        </div>
      </div>
      <div style={sheetSection}>
        <span style={sheetRowTitle}>state</span>
        <div style={sheetRow}>
          <div style={sheetCell}>
            <span style={sheetLabel}>logged in</span>
            <HeaderAuth {...args} {...{ state: "logged in" }} />
          </div>
          <div style={sheetCell}>
            <span style={sheetLabel}>logged in - hover</span>
            <HeaderAuth {...args} {...{ state: "logged in - hover" }} />
          </div>
        </div>
      </div>
    </div>
  ),
};
