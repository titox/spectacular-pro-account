// Generated. Do not edit — regenerate with `specs webcomponents`.
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { html, nothing } from 'lit';
import { LitHost } from '../../../../storybook/lib/LitHost';
import './scaffold';
import { CardGridPricingDefaults, type CardGridPricingProps } from './contract';
import '../PricingCard/component';

type Args = CardGridPricingProps & {
  cardGrid?: unknown;
};

// One render path for every story: bind each contract prop as an
// attribute (typed properties convert them back; attributes survive the
// docs panel's DOM serialization), place slot args into light-DOM children.
// Object props are the exception: they bind as JS properties (ADR-111).
const renderComponent = (a: Args) => html`
  <card-grid-pricing platform=${a.platform ?? nothing}>
    ${a.cardGrid != null ? html`<div slot="card-grid" style="display: contents">${a.cardGrid}</div>` : nothing}
  </card-grid-pricing>
`;

const meta = {
  title: 'Components/Card Grid Pricing/Web component',
  id: 'web-components-card-grid-pricing',
  parameters: { docs: { source: { type: 'code' } } },
  render: (a: Args) => React.createElement(LitHost, { template: renderComponent(a) }),
  argTypes: {
    platform: { control: 'select', options: ["desktop","mobile"], table: { defaultValue: { summary: "desktop" } } },
    cardGrid: { control: false },
  },
  args: {
    ...CardGridPricingDefaults,
    cardGrid: html`
      <!-- cardGrid: slotContentExamples/cardGridPricing__cardGrid__default -->
      <pricing-card device="desktop" variant="stroke" data-element="pricingCard" style="flex: 1 0 0"></pricing-card>
      <pricing-card device="desktop" variant="brand" data-element="pricingCard2" style="flex: 1 0 0"></pricing-card>
      <pricing-card device="desktop" variant="stroke" data-element="pricingCard3" style="flex: 1 0 0"></pricing-card>
    `,
  },
} satisfies Meta<Args>;

export default meta;
type Story = StoryObj<Args>;

export const Default: Story = {};

export const PlatformMobile: Story = {
  args: {
    platform: "mobile",
    cardGrid: html`
      <!-- cardGrid: slotContentExamples/cardGridPricing__cardGrid__mobile -->
      <pricing-card device="mobile" variant="stroke" data-element="pricingCard" style="flex: 1 0 0"></pricing-card>
      <pricing-card device="mobile" variant="brand" data-element="pricingCard2" style="flex: 1 0 0"></pricing-card>
      <pricing-card device="mobile" variant="stroke" data-element="pricingCard3" style="flex: 1 0 0"></pricing-card>
    `,
  },
};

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
            ${renderComponent(args)}
          </div>
        </div>
      </div>
      <div style=${sheetSection}>
        <span style=${sheetRowTitle}>platform</span>
        <div style=${sheetRow}>
          <div style=${sheetCell}>
            <span style=${sheetLabel}>mobile</span>
            ${renderComponent({ ...args, platform: "mobile",
              cardGrid: html`
      <!-- cardGrid: slotContentExamples/cardGridPricing__cardGrid__mobile -->
      <pricing-card device="mobile" variant="stroke" data-element="pricingCard" style="flex: 1 0 0"></pricing-card>
      <pricing-card device="mobile" variant="brand" data-element="pricingCard2" style="flex: 1 0 0"></pricing-card>
      <pricing-card device="mobile" variant="stroke" data-element="pricingCard3" style="flex: 1 0 0"></pricing-card>
            `,
            })}
          </div>
        </div>
      </div>
    </div>
  ` }),
};
