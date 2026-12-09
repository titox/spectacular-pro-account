// Generated. Do not edit — regenerate with `specs react`.
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { HeroSlot } from './scaffold';
import { HeroSlotDefaults } from './contract';

const meta = {
  title: 'Components/Hero (Slot)/React',
  id: 'components-hero-slot',
  component: HeroSlot,
  argTypes: {
    platform: { control: 'select', options: ["desktop","mobile"], table: { defaultValue: { summary: "desktop" } } },
    slot: { control: false },
  },
  args: {
    ...HeroSlotDefaults,
  },
} satisfies Meta<typeof HeroSlot>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const PlatformMobile: Story = { args: { platform: "mobile" } };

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
            <HeroSlot {...args} />
          </div>
        </div>
      </div>
      <div style={sheetSection}>
        <span style={sheetRowTitle}>platform</span>
        <div style={sheetRow}>
          <div style={sheetCell}>
            <span style={sheetLabel}>mobile</span>
            <HeroSlot {...args} {...{ platform: "mobile" }} />
          </div>
        </div>
      </div>
    </div>
  ),
};
