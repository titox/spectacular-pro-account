// Generated. Do not edit — regenerate with `specs react`.
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { PricingCard } from './component';
import { PricingCardDefaults } from './contract';

const meta = {
  title: 'Components/Pricing Card/React',
  id: 'components-pricing-card',
  component: PricingCard,
  argTypes: {
    device: { control: 'select', options: ["desktop","mobile"], table: { defaultValue: { summary: "desktop" } } },
    variant: { control: 'select', options: ["stroke","brand"], table: { defaultValue: { summary: "stroke" } } },
  },
  args: {
    ...PricingCardDefaults,
  },
} satisfies Meta<typeof PricingCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const VariantBrand: Story = { args: { variant: "brand" } };
export const DeviceMobile: Story = { args: { device: "mobile" } };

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
            <PricingCard {...args} />
          </div>
        </div>
      </div>
      <div style={sheetSection}>
        <span style={sheetRowTitle}>variant</span>
        <div style={sheetRow}>
          <div style={sheetCell}>
            <span style={sheetLabel}>brand</span>
            <PricingCard {...args} {...{ variant: "brand" }} />
          </div>
        </div>
      </div>
      <div style={sheetSection}>
        <span style={sheetRowTitle}>device</span>
        <div style={sheetRow}>
          <div style={sheetCell}>
            <span style={sheetLabel}>mobile</span>
            <PricingCard {...args} {...{ device: "mobile" }} />
          </div>
        </div>
      </div>
    </div>
  ),
};
