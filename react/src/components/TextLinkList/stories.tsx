// Generated. Do not edit — regenerate with `specs react`.
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { TextLinkList } from './scaffold';
import { TextLinkListDefaults } from './contract';
import { TextLinkListItem } from '../TextLinkListItem/scaffold';

const meta = {
  title: 'Components/Text Link List/React',
  id: 'components-text-link-list',
  component: TextLinkList,
  argTypes: {
    density: { control: 'select', options: ["default","tight"], table: { defaultValue: { summary: "default" } } },
    hasTitle: { table: { defaultValue: { summary: "true" } } },
    slot: { control: false },
  },
  args: {
    ...TextLinkListDefaults,
    slot: (
      <>
        {/* slot: slotContentExamples/textLinkList__slot__default */}
        <TextLinkListItem text="List item" style={{ flexShrink: '0' }} />
        <TextLinkListItem text="List item" style={{ flexShrink: '0' }} />
        <TextLinkListItem text="List item" style={{ flexShrink: '0' }} />
        <TextLinkListItem text="List item" style={{ flexShrink: '0' }} />
        <TextLinkListItem text="List item" style={{ flexShrink: '0' }} />
        <TextLinkListItem text="List item" style={{ flexShrink: '0' }} />
        <TextLinkListItem text="List item" style={{ flexShrink: '0' }} />
      </>
    ),
  },
} satisfies Meta<typeof TextLinkList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const DensityTight: Story = { args: { density: "tight" } };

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
            <TextLinkList {...args} />
          </div>
        </div>
      </div>
      <div style={sheetSection}>
        <span style={sheetRowTitle}>density</span>
        <div style={sheetRow}>
          <div style={sheetCell}>
            <span style={sheetLabel}>tight</span>
            <TextLinkList {...args} {...{ density: "tight" }} />
          </div>
        </div>
      </div>
    </div>
  ),
};
