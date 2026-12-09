// Generated. Do not edit — regenerate with `specs react`.
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { Tabs } from './scaffold';
import { Tab } from '../Tab/component';

const meta = {
  title: 'Components/Tabs/React',
  id: 'components-tabs',
  component: Tabs,
  argTypes: {
    slot: { control: false },
  },
  args: {
  },
  render: (args) => (
    <Tabs {...args}>
        {/* slot: slotContentExamples/tabs__slot__default */}
        <Tab label="Label" state="default" active="on" style={{ flexShrink: '0' }} />
        <Tab label="Label" state="default" active="off" style={{ flexShrink: '0' }} />
        <Tab label="Label" state="default" active="off" style={{ flexShrink: '0' }} />
        <Tab label="Label" state="default" active="off" style={{ flexShrink: '0' }} />
        <Tab label="Label" state="default" active="off" style={{ flexShrink: '0' }} />
        <Tab label="Label" state="default" active="off" style={{ flexShrink: '0' }} />
    </Tabs>
  ),
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};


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
            <Tabs {...args}>
        {/* slot: slotContentExamples/tabs__slot__default */}
        <Tab label="Label" state="default" active="on" style={{ flexShrink: '0' }} />
        <Tab label="Label" state="default" active="off" style={{ flexShrink: '0' }} />
        <Tab label="Label" state="default" active="off" style={{ flexShrink: '0' }} />
        <Tab label="Label" state="default" active="off" style={{ flexShrink: '0' }} />
        <Tab label="Label" state="default" active="off" style={{ flexShrink: '0' }} />
        <Tab label="Label" state="default" active="off" style={{ flexShrink: '0' }} />
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  ),
};
