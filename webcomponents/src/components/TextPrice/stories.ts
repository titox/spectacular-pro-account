// Generated. Do not edit — regenerate with `specs webcomponents`.
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { html, nothing } from 'lit';
import { LitHost } from '../../../../storybook/lib/LitHost';
import './scaffold';
import { TextPriceDefaults, type TextPriceProps } from './contract';

type Args = TextPriceProps & {
};

/** A cleared text control reads as null, so a gated element disappears. */
const assembleArgs = (a: Args): Args => ({
  ...a,
  ...(a["price"] === '' ? { price: null } : {}),
  ...(a["label"] === '' ? { label: null } : {}),
  ...(a["currency"] === '' ? { currency: null } : {}),
});

// One render path for every story: bind each contract prop as an
// attribute (typed properties convert them back; attributes survive the
// docs panel's DOM serialization), place slot args into light-DOM children.
// Object props are the exception: they bind as JS properties (ADR-111).
const renderComponent = (a: Args) => html`
  <text-price size=${a.size ?? nothing} price=${a.price ?? nothing} label=${a.label ?? nothing} currency=${a.currency ?? nothing}>
  </text-price>
`;

const meta = {
  title: 'Components/Text Price/Web component',
  id: 'web-components-text-price',
  parameters: { docs: { source: { type: 'code' } } },
  render: (a: Args) => React.createElement(LitHost, { template: renderComponent(assembleArgs(a)) }),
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
} satisfies Meta<Args>;

export default meta;
type Story = StoryObj<Args>;

export const Default: Story = {};

export const SizeSmall: Story = { args: { size: "small" } };

const sheetCell = 'display: flex; flex-direction: column; align-items: flex-start; gap: 8px';
const sheetLabel = 'font: 11px system-ui; color: #666';
const sheetRow = 'display: flex; flex-wrap: wrap; gap: 24px 32px; align-items: flex-start';
const sheetRowTitle = 'font: 600 12px system-ui; color: #111; text-transform: capitalize';
const sheetSection = 'display: flex; flex-direction: column; gap: 12px';

export const StickerSheet: Story = {
  parameters: { layout: 'padded', controls: { disable: true } },
  render: (args) => React.createElement(LitHost, { template: html`
    <div style="display: flex; flex-direction: column; gap: 40px">
      <div style=${sheetSection}>
        <span style=${sheetRowTitle}>Default</span>
        <div style=${sheetRow}>
          <div style=${sheetCell}>
            <span style=${sheetLabel}>Default</span>
            ${renderComponent(assembleArgs(args))}
          </div>
        </div>
      </div>
      <div style=${sheetSection}>
        <span style=${sheetRowTitle}>size</span>
        <div style=${sheetRow}>
          <div style=${sheetCell}>
            <span style=${sheetLabel}>small</span>
            ${renderComponent(assembleArgs({ ...args, size: "small" }))}
          </div>
        </div>
      </div>
    </div>
  ` }),
};
