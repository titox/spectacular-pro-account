// Generated. Do not edit — regenerate with `specs react`.
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { TextList } from './scaffold';
import { TextListDefaults } from './contract';
import { TextListItem } from '../TextListItem/scaffold';

const meta = {
  title: 'Components/Text List/React',
  id: 'components-text-list',
  component: TextList,
  argTypes: {
    density: { control: 'select', options: ["default","tight"], table: { defaultValue: { summary: "default" } } },
    hasTitle: { table: { defaultValue: { summary: "false" } } },
    slot: { control: false },
  },
  args: {
    ...TextListDefaults,
    slot: (
      <>
        {/* slot: slotContentExamples/textList__slot__default */}
        <TextListItem text="List item" style={{ flexShrink: '0' }} />
        <TextListItem text="List item" style={{ flexShrink: '0' }} />
        <TextListItem text="List item" style={{ flexShrink: '0' }} />
        <TextListItem text="List item" style={{ flexShrink: '0' }} />
        <TextListItem text="List item" style={{ flexShrink: '0' }} />
        <TextListItem text="List item" style={{ flexShrink: '0' }} />
        <TextListItem text="List item" style={{ flexShrink: '0' }} />
      </>
    ),
  },
} satisfies Meta<typeof TextList>;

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
            <TextList {...args} />
          </div>
        </div>
      </div>
      <div style={sheetSection}>
        <span style={sheetRowTitle}>density</span>
        <div style={sheetRow}>
          <div style={sheetCell}>
            <span style={sheetLabel}>tight</span>
            <TextList {...args} {...{ density: "tight" }} />
          </div>
        </div>
      </div>
    </div>
  ),
};
