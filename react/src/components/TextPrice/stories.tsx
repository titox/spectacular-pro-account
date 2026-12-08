// Generated. Do not edit — regenerate with `specs react`.
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { TextPrice } from './scaffold';
import { TextPriceDefaults } from './contract';

type StoryArgs = React.ComponentProps<typeof TextPrice>;

/** A cleared text control reads as null, so a gated element disappears. */
const assembleArgs = (args: StoryArgs): React.ComponentProps<typeof TextPrice> => {
  const rest = args;
  return {
    ...rest,
    ...(rest["price"] === '' ? { price: null } : {}),
    ...(rest["label"] === '' ? { label: null } : {}),
    ...(rest["currency"] === '' ? { currency: null } : {}),
  };
};

const meta = {
  title: 'Components/Text Price/React',
  id: 'components-text-price',
  component: TextPrice,
  argTypes: {
    size: { control: 'select', options: ["large","small"], table: { defaultValue: { summary: "large" } } },
    price: { control: 'text' },
    label: { control: 'text' },
    currency: { control: 'text' },
  },
  args: {
    ...TextPriceDefaults,
    price: "50",
    label: "/ mo",
    currency: "$",
  },
  render: (args) => <TextPrice {...assembleArgs(args)} />,
} satisfies Meta<StoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const SizeSmall: Story = { args: { size: "small" } };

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
            <TextPrice {...assembleArgs(args)} />
          </div>
        </div>
      </div>
      <div style={sheetSection}>
        <span style={sheetRowTitle}>size</span>
        <div style={sheetRow}>
          <div style={sheetCell}>
            <span style={sheetLabel}>small</span>
            <TextPrice {...assembleArgs({ ...args, size: "small" })} />
          </div>
        </div>
      </div>
    </div>
  ),
};
