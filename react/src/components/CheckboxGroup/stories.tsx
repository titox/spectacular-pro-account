// Generated. Do not edit — regenerate with `specs react`.
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { CheckboxGroup } from './component';
import { CheckboxGroupDefaults } from './contract';

const meta = {
  title: 'Components/Checkbox Group/React',
  id: 'components-checkbox-group',
  component: CheckboxGroup,
  argTypes: {
    orientation: { control: 'select', options: ["horizontal","vertical"], table: { defaultValue: { summary: "horizontal" } } },
  },
  args: {
    ...CheckboxGroupDefaults,
  },
} satisfies Meta<typeof CheckboxGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const OrientationVertical: Story = { args: { orientation: "vertical" } };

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
            <CheckboxGroup {...args} />
          </div>
        </div>
      </div>
      <div style={sheetSection}>
        <span style={sheetRowTitle}>orientation</span>
        <div style={sheetRow}>
          <div style={sheetCell}>
            <span style={sheetLabel}>vertical</span>
            <CheckboxGroup {...args} {...{ orientation: "vertical" }} />
          </div>
        </div>
      </div>
    </div>
  ),
};
