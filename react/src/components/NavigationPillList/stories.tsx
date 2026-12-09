// Generated. Do not edit — regenerate with `specs react`.
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { NavigationPillList } from './scaffold';
import { NavigationPillListDefaults } from './contract';
import { NavigationPill } from '../NavigationPill/scaffold';

const meta = {
  title: 'Components/Navigation Pill List/React',
  id: 'components-navigation-pill-list',
  component: NavigationPillList,
  argTypes: {
    direction: { control: 'select', options: ["row","column"], table: { defaultValue: { summary: "row" } } },
    link6: { table: { defaultValue: { summary: "true" } } },
    link2: { table: { defaultValue: { summary: "true" } } },
    link5: { table: { defaultValue: { summary: "true" } } },
    link4: { table: { defaultValue: { summary: "true" } } },
    link3: { table: { defaultValue: { summary: "true" } } },
    link1: { table: { defaultValue: { summary: "true" } } },
    link7: { table: { defaultValue: { summary: "true" } } },
    slot: { control: false },
    slot2: { control: false },
  },
  args: {
    ...NavigationPillListDefaults,
    slot: (
      <>
        {/* slot: slotContentExamples/navigationPillList__slot__default */}
        <NavigationPill label="Link" state="active" style={{ flexShrink: '0' }} />
        <NavigationPill label="Link" state="default" style={{ flexShrink: '0' }} />
        <NavigationPill label="Link" state="default" style={{ flexShrink: '0' }} />
        <NavigationPill label="Link" state="default" style={{ flexShrink: '0' }} />
        <NavigationPill label="Link" state="default" style={{ flexShrink: '0' }} />
        <NavigationPill label="Link" state="default" style={{ flexShrink: '0' }} />
        <NavigationPill label="Link" state="default" style={{ flexShrink: '0' }} />
      </>
    ),
  },
} satisfies Meta<typeof NavigationPillList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const DirectionColumn: Story = {
  args: {
    direction: "column",
    slot2: (
      <>
        {/* slot2: slotContentExamples/navigationPillList__slot2__column */}
        <NavigationPill label="Link" state="default" style={{ width: '100%', flexShrink: '0' }} />
        <NavigationPill label="Link" state="active" style={{ width: '100%', flexShrink: '0' }} />
        <NavigationPill label="Link" state="default" style={{ width: '100%', flexShrink: '0' }} />
        <NavigationPill label="Link" state="default" style={{ width: '100%', flexShrink: '0' }} />
        <NavigationPill label="Link" state="default" style={{ width: '100%', flexShrink: '0' }} />
        <NavigationPill label="Link" state="default" style={{ width: '100%', flexShrink: '0' }} />
      </>
    ),
  },
};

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
            <NavigationPillList {...args} />
          </div>
        </div>
      </div>
      <div style={sheetSection}>
        <span style={sheetRowTitle}>direction</span>
        <div style={sheetRow}>
          <div style={sheetCell}>
            <span style={sheetLabel}>column</span>
            <NavigationPillList {...args} {...{ direction: "column",
              slot2: (
                <>
        {/* slot2: slotContentExamples/navigationPillList__slot2__column */}
        <NavigationPill label="Link" state="default" style={{ width: '100%', flexShrink: '0' }} />
        <NavigationPill label="Link" state="active" style={{ width: '100%', flexShrink: '0' }} />
        <NavigationPill label="Link" state="default" style={{ width: '100%', flexShrink: '0' }} />
        <NavigationPill label="Link" state="default" style={{ width: '100%', flexShrink: '0' }} />
        <NavigationPill label="Link" state="default" style={{ width: '100%', flexShrink: '0' }} />
        <NavigationPill label="Link" state="default" style={{ width: '100%', flexShrink: '0' }} />
                </>
              ),
            }} />
          </div>
        </div>
      </div>
    </div>
  ),
};
