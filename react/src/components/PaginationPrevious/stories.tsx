// Generated. Do not edit — regenerate with `specs react`.
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { PaginationPrevious } from './scaffold';
import { PaginationPreviousDefaults } from './contract';

const meta = {
  title: 'Components/Pagination Previous/React',
  id: 'components-pagination-previous',
  component: PaginationPrevious,
  argTypes: {
    state: { control: 'select', options: ["default","hover","disabled"], table: { defaultValue: { summary: "default" } } },
  },
  args: {
    ...PaginationPreviousDefaults,
  },
} satisfies Meta<typeof PaginationPrevious>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const StateHover: Story = { args: { state: "hover" } };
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
            <PaginationPrevious {...args} />
          </div>
        </div>
      </div>
      <div style={sheetSection}>
        <span style={sheetRowTitle}>state</span>
        <div style={sheetRow}>
          <div style={sheetCell}>
            <span style={sheetLabel}>hover</span>
            <PaginationPrevious {...args} {...{ state: "hover" }} />
          </div>
          <div style={sheetCell}>
            <span style={sheetLabel}>disabled</span>
            <PaginationPrevious {...args} {...{ state: "disabled" }} />
          </div>
        </div>
      </div>
    </div>
  ),
};
