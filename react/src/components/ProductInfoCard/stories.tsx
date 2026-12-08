// Generated. Do not edit — regenerate with `specs react`.
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { ProductInfoCard } from './component';
import { ProductInfoCardDefaults } from './contract';
import { Text } from '../Text/scaffold';
import { TextStrong } from '../TextStrong/component';
import { TextSmall } from '../TextSmall/scaffold';

const meta = {
  title: 'Components/Product Info Card/React',
  id: 'components-product-info-card',
  component: ProductInfoCard,
  argTypes: {
    showDescription: { table: { defaultValue: { summary: "true" } } },
    body: { control: false },
  },
  args: {
    ...ProductInfoCardDefaults,
    body: (
      <>
        {/* body: slotContentExamples/productInfoCard__body__default */}
        <Text text="Text" style={{ width: '100%', flexShrink: '0' }} />
        <TextStrong text="$0" style={{ flexShrink: '0' }} />
        <TextSmall text="Body text." style={{ width: '100%', flexShrink: '0' }} />
      </>
    ),
  },
} satisfies Meta<typeof ProductInfoCard>;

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
            <ProductInfoCard {...args} />
          </div>
        </div>
      </div>
    </div>
  ),
};
