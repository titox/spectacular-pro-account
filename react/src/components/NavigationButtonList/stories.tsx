// Generated. Do not edit — regenerate with `specs react`.
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { NavigationButtonList } from './component';
import { NavigationButtonListDefaults } from './contract';
import { NavigationButton } from '../NavigationButton/component';

const meta = {
  title: 'Components/Navigation Button List/React',
  id: 'components-navigation-button-list',
  component: NavigationButtonList,
  argTypes: {
    direction: { control: 'select', options: ["row","column"], table: { defaultValue: { summary: "row" } } },
    link2: { table: { defaultValue: { summary: "true" } } },
    link5: { table: { defaultValue: { summary: "true" } } },
    link4: { table: { defaultValue: { summary: "true" } } },
    link3: { table: { defaultValue: { summary: "true" } } },
    link1: { table: { defaultValue: { summary: "true" } } },
    slot: { control: false },
  },
  args: {
    ...NavigationButtonListDefaults,
  },
  render: (args) => (
    <NavigationButtonList {...args}>
        {/* slot: slotContentExamples/navigationButtonList__slot__default */}
        <NavigationButton icon="star" label="Label" state="default" direction="column" type="small" style={{ height: '100%', flexShrink: '0' }} />
        <NavigationButton icon="star" label="Label" state="active" direction="column" type="small" style={{ height: '100%', flexShrink: '0' }} />
        <NavigationButton icon="star" label="Label" state="default" direction="column" type="small" style={{ height: '100%', flexShrink: '0' }} />
        <NavigationButton icon="star" label="Label" state="default" direction="column" type="small" style={{ height: '100%', flexShrink: '0' }} />
        <NavigationButton icon="star" label="Label" state="default" direction="column" type="small" style={{ height: '100%', flexShrink: '0' }} />
    </NavigationButtonList>
  ),
} satisfies Meta<typeof NavigationButtonList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const DirectionColumn: Story = {
  args: {
    direction: "column",
  },
  render: (args) => (
    <NavigationButtonList {...args}>
        {/* slot: slotContentExamples/navigationButtonList__slot__column */}
        <NavigationButton icon="star" label="Label" state="default" direction="row" type="small" style={{ flex: '1 0 0' }} />
        <NavigationButton icon="star" label="Label" state="active" direction="row" type="small" style={{ flex: '1 0 0' }} />
        <NavigationButton icon="star" label="Label" state="default" direction="row" type="small" style={{ flex: '1 0 0' }} />
        <NavigationButton icon="star" label="Label" state="default" direction="row" type="small" style={{ flex: '1 0 0' }} />
        <NavigationButton icon="star" label="Label" state="default" direction="row" type="small" style={{ flex: '1 0 0' }} />
    </NavigationButtonList>
  ),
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
            <NavigationButtonList {...args}>
        {/* slot: slotContentExamples/navigationButtonList__slot__default */}
        <NavigationButton icon="star" label="Label" state="default" direction="column" type="small" style={{ height: '100%', flexShrink: '0' }} />
        <NavigationButton icon="star" label="Label" state="active" direction="column" type="small" style={{ height: '100%', flexShrink: '0' }} />
        <NavigationButton icon="star" label="Label" state="default" direction="column" type="small" style={{ height: '100%', flexShrink: '0' }} />
        <NavigationButton icon="star" label="Label" state="default" direction="column" type="small" style={{ height: '100%', flexShrink: '0' }} />
        <NavigationButton icon="star" label="Label" state="default" direction="column" type="small" style={{ height: '100%', flexShrink: '0' }} />
            </NavigationButtonList>
          </div>
        </div>
      </div>
      <div style={sheetSection}>
        <span style={sheetRowTitle}>direction</span>
        <div style={sheetRow}>
          <div style={sheetCell}>
            <span style={sheetLabel}>column</span>
            <NavigationButtonList {...args} {...{ direction: "column" }}>
        {/* slot: slotContentExamples/navigationButtonList__slot__column */}
        <NavigationButton icon="star" label="Label" state="default" direction="row" type="small" style={{ flex: '1 0 0' }} />
        <NavigationButton icon="star" label="Label" state="active" direction="row" type="small" style={{ flex: '1 0 0' }} />
        <NavigationButton icon="star" label="Label" state="default" direction="row" type="small" style={{ flex: '1 0 0' }} />
        <NavigationButton icon="star" label="Label" state="default" direction="row" type="small" style={{ flex: '1 0 0' }} />
        <NavigationButton icon="star" label="Label" state="default" direction="row" type="small" style={{ flex: '1 0 0' }} />
            </NavigationButtonList>
          </div>
        </div>
      </div>
    </div>
  ),
};
