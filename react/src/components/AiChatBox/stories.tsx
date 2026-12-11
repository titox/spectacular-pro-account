// Generated. Do not edit — regenerate with `specs react`.
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { AiChatBox } from './component';
import { AiChatBoxDefaults } from './contract';

const meta = {
  title: 'Components/AI Chat Box/React',
  id: 'components-ai-chat-box',
  component: AiChatBox,
  argTypes: {
    state: { control: 'select', options: ["default","active"], table: { defaultValue: { summary: "default" } } },
  },
  args: {
    ...AiChatBoxDefaults,
  },
} satisfies Meta<typeof AiChatBox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const StateActive: Story = { args: { state: "active" } };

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
            <AiChatBox {...args} />
          </div>
        </div>
      </div>
      <div style={sheetSection}>
        <span style={sheetRowTitle}>state</span>
        <div style={sheetRow}>
          <div style={sheetCell}>
            <span style={sheetLabel}>active</span>
            <AiChatBox {...args} {...{ state: "active" }} />
          </div>
        </div>
      </div>
    </div>
  ),
};
