// Generated. Do not edit — regenerate with `specs react`.
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { ButtonGroup } from './component';
import { ButtonGroupDefaults } from './contract';

const meta = {
  title: 'Components/Button Group/React',
  id: 'components-button-group',
  component: ButtonGroup,
  argTypes: {
    align: { control: 'select', options: ["justify","start","end","center","stack"], table: { defaultValue: { summary: "justify" } } },
    buttonStart: { table: { defaultValue: { summary: "true" } } },
    buttonEnd: { table: { defaultValue: { summary: "true" } } },
  },
  args: {
    ...ButtonGroupDefaults,
  },
} satisfies Meta<typeof ButtonGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const AlignStart: Story = { args: { align: "start" } };
export const AlignEnd: Story = { args: { align: "end" } };
export const AlignCenter: Story = { args: { align: "center" } };
export const AlignStack: Story = { args: { align: "stack" } };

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
            <ButtonGroup {...args} />
          </div>
        </div>
      </div>
      <div style={sheetSection}>
        <span style={sheetRowTitle}>align</span>
        <div style={sheetRow}>
          <div style={sheetCell}>
            <span style={sheetLabel}>start</span>
            <ButtonGroup {...args} {...{ align: "start" }} />
          </div>
          <div style={sheetCell}>
            <span style={sheetLabel}>end</span>
            <ButtonGroup {...args} {...{ align: "end" }} />
          </div>
          <div style={sheetCell}>
            <span style={sheetLabel}>center</span>
            <ButtonGroup {...args} {...{ align: "center" }} />
          </div>
          <div style={sheetCell}>
            <span style={sheetLabel}>stack</span>
            <ButtonGroup {...args} {...{ align: "stack" }} />
          </div>
        </div>
      </div>
    </div>
  ),
};
