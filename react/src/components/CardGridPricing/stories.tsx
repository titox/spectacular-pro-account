// Generated. Do not edit — regenerate with `specs react`.
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { CardGridPricing } from './scaffold';
import { CardGridPricingDefaults } from './contract';
import { PricingCard } from '../PricingCard/component';

const meta = {
  title: 'Components/Card Grid Pricing/React',
  id: 'components-card-grid-pricing',
  component: CardGridPricing,
  argTypes: {
    platform: { control: 'select', options: ["desktop","mobile"], table: { defaultValue: { summary: "desktop" } } },
    cardGrid: { control: false },
  },
  args: {
    ...CardGridPricingDefaults,
    cardGrid: (
      <>
        {/* cardGrid: slotContentExamples/cardGridPricing__cardGrid__default */}
        <PricingCard device="desktop" variant="stroke" style={{ flex: '1 0 0' }} />
        <PricingCard device="desktop" variant="brand" style={{ flex: '1 0 0' }} />
        <PricingCard device="desktop" variant="stroke" style={{ flex: '1 0 0' }} />
      </>
    ),
  },
} satisfies Meta<typeof CardGridPricing>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const PlatformMobile: Story = {
  args: {
    platform: "mobile",
    cardGrid: (
      <>
        {/* cardGrid: slotContentExamples/cardGridPricing__cardGrid__mobile */}
        <PricingCard device="mobile" variant="stroke" style={{ flex: '1 0 0' }} />
        <PricingCard device="mobile" variant="brand" style={{ flex: '1 0 0' }} />
        <PricingCard device="mobile" variant="stroke" style={{ flex: '1 0 0' }} />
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
            <CardGridPricing {...args} />
          </div>
        </div>
      </div>
      <div style={sheetSection}>
        <span style={sheetRowTitle}>platform</span>
        <div style={sheetRow}>
          <div style={sheetCell}>
            <span style={sheetLabel}>mobile</span>
            <CardGridPricing {...args} {...{ platform: "mobile",
              cardGrid: (
                <>
        {/* cardGrid: slotContentExamples/cardGridPricing__cardGrid__mobile */}
        <PricingCard device="mobile" variant="stroke" style={{ flex: '1 0 0' }} />
        <PricingCard device="mobile" variant="brand" style={{ flex: '1 0 0' }} />
        <PricingCard device="mobile" variant="stroke" style={{ flex: '1 0 0' }} />
                </>
              ),
            }} />
          </div>
        </div>
      </div>
    </div>
  ),
};
